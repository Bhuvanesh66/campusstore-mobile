import assert from 'node:assert/strict';
import { loadEnvFile } from 'node:process';

// Run from the repo root. Only the public URL/key are needed; no user token.
try { loadEnvFile('.env'); } catch (error) { if (error.code !== 'ENOENT') throw error; }

const base = process.env.EXPO_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
assert.ok(base?.startsWith('https://'), 'Set EXPO_PUBLIC_SUPABASE_URL in .env.');
assert.ok(key?.startsWith('sb_publishable_'), 'Use EXPO_PUBLIC_SUPABASE_KEY with a publishable key.');

const checks = [];
async function request(path, options = {}) {
  const response = await fetch(`${base}/rest/v1/${path}`, {
    ...options,
    headers: { apikey: key, 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  const body = await response.json();
  return { status: response.status, body };
}

const categories = await request('category?select=id,name,image&order=name');
assert.equal(categories.status, 200);
assert.ok(Array.isArray(categories.body) && categories.body.length >= 5);
checks.push({ name: 'public categories', status: 200, count: categories.body.length });

const products = await request('products?select=id,name,image,quantity,price,category_id&order=id');
assert.equal(products.status, 200);
assert.ok(Array.isArray(products.body) && products.body.length >= 15);
const categoryIds = new Set(categories.body.map(({ id }) => String(id)));
assert.ok(products.body.every((p) => categoryIds.has(String(p.category_id)) && Number(p.price) >= 0));
checks.push({ name: 'public products and valid category references', status: 200, count: products.body.length });

const sample = products.body[0];
const filtered = await request(`products?select=id,category_id&category_id=eq.${sample.category_id}`);
assert.equal(filtered.status, 200);
assert.deepEqual(filtered.body.map(({ id }) => id).sort((a, b) => a - b),
  products.body.filter((p) => p.category_id === sample.category_id).map(({ id }) => id).sort((a, b) => a - b));
checks.push({ name: 'server category filter', status: 200, category_id: sample.category_id, count: filtered.body.length });

const sorted = await request('products?select=id,price&price=lt.100&order=price.asc,id.asc');
assert.equal(sorted.status, 200);
const prices = sorted.body.map(({ price }) => Number(price));
assert.ok(prices.every((price, index) => price < 100 && (index === 0 || prices[index - 1] <= price)));
assert.equal(sorted.body.length, products.body.filter((p) => Number(p.price) < 100).length);
checks.push({ name: 'server price filter and ascending sort', status: 200, prices });

const emptyCategory = categories.body.find((c) => !products.body.some((p) => p.category_id === c.id));
assert.ok(emptyCategory, 'Keep an empty category for the assignment acceptance test.');
const empty = await request(`products?select=id&category_id=eq.${emptyCategory.id}`);
assert.equal(empty.status, 200);
assert.deepEqual(empty.body, []);
checks.push({ name: 'valid empty category', status: 200, category_id: emptyCategory.id });

assert.ok(!categoryIds.has('2147483647'), 'Unknown-ID fixture now exists; choose a different ID.');
const missing = await request('category?select=id&id=eq.2147483647');
assert.equal(missing.status, 200);
assert.deepEqual(missing.body, []);
checks.push({ name: 'unknown numeric category', status: 200, count: 0 });

// No-op write: even if permissions regress, the requested price is unchanged.
const patch = await request(`products?id=eq.${sample.id}`, {
  method: 'PATCH', body: JSON.stringify({ price: sample.price }),
});
assert.ok([401, 403].includes(patch.status), 'Guest PATCH must be denied.');
assert.equal(patch.body.code, '42501');
checks.push({ name: 'guest write denied', status: patch.status, postgres_code: patch.body.code });

const after = await request(`products?select=id,price&id=eq.${sample.id}`);
assert.equal(after.status, 200);
assert.equal(after.body.length, 1);
assert.equal(Number(after.body[0].price), Number(sample.price));
checks.push({ name: 'price unchanged after denied write', status: 200, product_id: sample.id, price: Number(sample.price) });

// Evidence deliberately omits keys, request headers and user tokens.
console.log(JSON.stringify({ checked_at: new Date().toISOString(), project_url: base, checks }, null, 2));
