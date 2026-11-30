// A category groups related campus products. `id` is a stable, URL-friendly string
// that later milestones use for navigation (/category/[id]) and for linking products.
export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://placehold.co/300x300/1F6F50/FFFFFF/png?text=Stationery',
  },
  {
    id: 'snacks',
    name: 'Snacks',
    image: 'https://placehold.co/300x300/D9822B/FFFFFF/png?text=Snacks',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://placehold.co/300x300/2F5D8A/FFFFFF/png?text=Study+Gear',
  },
  {
    id: 'bottles',
    name: 'Bottles',
    image: 'https://placehold.co/300x300/2A9D8F/FFFFFF/png?text=Bottles',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://placehold.co/300x300/7A4E9C/FFFFFF/png?text=Room%5CnEssentials',
  },
  {
    // A real category with no products yet: opening it shows the FlatList empty state.
    id: 'campus-merch',
    name: 'Campus Merch',
    image: 'https://placehold.co/300x300/B23A48/FFFFFF/png?text=Campus%5CnMerch',
  },
];
