export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};

export type ProductRow = Omit<Product, 'id' | 'category_id' | 'price'> & {
  id: number;
  category_id: number;
  price: number | string;
};

export function normalizeProduct(row: ProductRow): Product {
  const price = Number(row.price);
  if (!Number.isFinite(price) || price < 0) throw new Error('The catalogue returned an invalid product price.');
  return { id: String(row.id), name: row.name, image: row.image,
    category_id: String(row.category_id), quantity: row.quantity, price };
}
