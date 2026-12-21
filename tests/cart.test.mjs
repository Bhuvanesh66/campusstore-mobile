import assert from 'node:assert/strict';
import test from 'node:test';

import { addItem, decrementItem, getCartTotals, getLineAmount, removeItem } from '../src/utils/cart.ts';

function product(id, price, name = 'Notebook') {
  return { id, price, name, category_id: '1', quantity: 'Pack of 2', image: 'https://example.com/product.png' };
}

test('normalized IDs identify rows even when two products have the same name', () => {
  const first = product('11', 50);
  const original = Object.freeze([Object.freeze({ product: first, count: 1 })]);
  const repeated = addItem(original, first);
  assert.equal(original[0].count, 1);
  assert.equal(repeated[0].count, 2);
  assert.deepEqual(addItem(repeated, product('12', 50)).map(({ count }) => count), [2, 1]);
});

test('repeated additions and decrements preserve positive counts only', () => {
  const item = product('11', 50);
  let items = [];
  for (let index = 0; index < 6; index++) items = addItem(items, item);
  assert.equal(items[0].count, 6);
  assert.equal(decrementItem(items, 'missing'), items);
  assert.equal(removeItem(items, 'missing'), items);
  for (let index = 0; index < 6; index++) items = decrementItem(items, item.id);
  assert.deepEqual(items, []);
});

test('totals count units and aggregate exact paise', () => {
  const notebook = product('11', 80);
  const pen = product('12', 25, 'Pen');
  const basket = [
    { product: notebook, count: 2 },
    { product: pen, count: 3 },
  ];
  assert.deepEqual(getCartTotals(basket), { totalItems: 5, totalAmount: 235 });
  assert.deepEqual(getCartTotals(removeItem(basket, notebook.id)), { totalItems: 3, totalAmount: 75 });
  assert.equal(getLineAmount({ product: product('13', 0.29), count: 3 }), 0.87);
  assert.deepEqual(getCartTotals([
    { product: product('13', 0.29), count: 3 },
    { product: product('14', 0.1), count: 3 },
  ]), { totalItems: 6, totalAmount: 1.17 });
});

test('the summary distinguishes selected units from distinct product rows', () => {
  const notebook = product('11', 50);
  const pen = product('12', 30, 'Pen');
  const items = addItem(addItem(addItem([], notebook), notebook), pen);
  assert.equal(items.length, 2);
  assert.deepEqual(getCartTotals(items), { totalItems: 3, totalAmount: 130 });
  assert.deepEqual(getCartTotals(decrementItem(items, notebook.id)), { totalItems: 2, totalAmount: 80 });
});
