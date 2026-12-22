import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizeCategory } from '../src/types/category.ts';
import { normalizeProduct } from '../src/types/product.ts';
import { isCategoryId, padGrid } from '../src/utils/catalogue.ts';

test('database IDs and decimal prices become navigation and display values', () => {
  assert.deepEqual(normalizeCategory({ id: 10, name: 'Exam Supplies', image: 'https://example.com/category.png' }), {
    id: '10', name: 'Exam Supplies', image: 'https://example.com/category.png',
  });
  const product = normalizeProduct({ id: 25, category_id: 10, name: 'Notebook', quantity: '200 pages',
    image: 'https://example.com/notebook.png', price: '60.50' });
  assert.equal(product.id, '25');
  assert.equal(product.category_id, '10');
  assert.equal(product.price, 60.5);
});

test('invalid and overflowing routes are rejected before a database request', () => {
  for (const id of ['1', '10', '2147483647']) assert.equal(isCategoryId(id), true);
  for (const id of ['', '0', '-1', '1.5', 'abc', '1 OR 1=1', '2147483648', '999999999999999999999']) {
    assert.equal(isCategoryId(id), false, id);
  }
});

test('odd grids add presentation padding without changing product counts or identity', () => {
  const products = Object.freeze([{ id: '1' }, { id: '2' }, { id: '3' }]);
  const padded = padGrid(products);
  assert.equal(products.length, 3);
  assert.equal(padded.length, 4);
  assert.equal(padded[3], null);
  assert.deepEqual(padded.filter(Boolean), products);
  assert.deepEqual(padGrid([]), []);
  assert.deepEqual(padGrid(products.slice(0, 2)), products.slice(0, 2));
});

test('invalid product prices cannot silently reach the UI', () => {
  const row = { id: 1, category_id: 1, name: 'Notebook', quantity: '1 pack', image: 'https://example.com/p.png' };
  for (const price of ['not-a-price', '-1', 'Infinity']) {
    assert.throws(() => normalizeProduct({ ...row, price }), /invalid product price/);
  }
});
