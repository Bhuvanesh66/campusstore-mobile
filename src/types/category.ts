export type Category = {
  id: string;
  name: string;
  image: string;
};

export type CategoryRow = Omit<Category, 'id'> & { id: number };

export function normalizeCategory(row: CategoryRow): Category {
  return { id: String(row.id), name: row.name, image: row.image };
}
