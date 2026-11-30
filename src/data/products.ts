// A product belongs to exactly one category: `categoryId` holds the `id` of a
// Category in categories.ts. Price is a plain number (rupees); the ₹ symbol is
// added by the UI, not stored in the data.
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'p1',
    categoryId: 'stationery',
    name: 'Spiral Notebook, A5 Ruled',
    price: 60,
    quantity: '200 pages',
    image: 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Spiral%5CnNotebook',
  },
  {
    id: 'p2',
    categoryId: 'stationery',
    name: 'Gel Pen Set, Blue and Black',
    price: 50,
    quantity: 'Pack of 5',
    image: 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Gel+Pens',
  },
  {
    id: 'p3',
    categoryId: 'stationery',
    name: 'Pastel Highlighter Set for Lecture Notes',
    price: 120,
    quantity: 'Pack of 4',
    image: 'https://placehold.co/400x400/DCEFE6/1F6F50/png?text=Highlighters',
  },

  // Snacks
  {
    id: 'p4',
    categoryId: 'snacks',
    name: 'Masala Peanuts',
    price: 30,
    quantity: '150 g',
    image: 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Masala%5CnPeanuts',
  },
  {
    id: 'p5',
    categoryId: 'snacks',
    name: 'Oat and Honey Granola Bars',
    price: 40,
    quantity: '2 x 35 g',
    image: 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Granola%5CnBars',
  },
  {
    id: 'p6',
    categoryId: 'snacks',
    name: 'Instant Noodles, Hostel Night Pack',
    price: 90,
    quantity: 'Pack of 4',
    image: 'https://placehold.co/400x400/FBE8D3/8A4B12/png?text=Instant%5CnNoodles',
  },

  // Study gear
  {
    id: 'p7',
    categoryId: 'study-gear',
    name: 'Scientific Calculator, 240 Functions',
    price: 650,
    quantity: '1 unit',
    image: 'https://placehold.co/400x400/DDE7F2/2F5D8A/png?text=Calculator',
  },
  {
    id: 'p8',
    categoryId: 'study-gear',
    name: 'Clip-on LED Study Lamp',
    price: 399,
    quantity: '1 unit, USB powered',
    image: 'https://placehold.co/400x400/DDE7F2/2F5D8A/png?text=Study%5CnLamp',
  },

  // Bottles
  {
    id: 'p9',
    categoryId: 'bottles',
    name: 'Steel Water Bottle',
    price: 349,
    quantity: '1 litre',
    image: 'https://placehold.co/400x400/D8F0ED/1E6E64/png?text=Steel%5CnBottle',
  },
  {
    id: 'p10',
    categoryId: 'bottles',
    name: 'Insulated Coffee Tumbler',
    price: 299,
    quantity: '350 ml',
    image: 'https://placehold.co/400x400/D8F0ED/1E6E64/png?text=Coffee%5CnTumbler',
  },

  // Room essentials
  {
    id: 'p11',
    categoryId: 'room-essentials',
    name: 'Laundry Mesh Bags',
    price: 149,
    quantity: 'Set of 2',
    image: 'https://placehold.co/400x400/EAE0F2/5B3577/png?text=Laundry%5CnBags',
  },
  {
    id: 'p12',
    categoryId: 'room-essentials',
    name: 'Extension Board with USB Ports',
    price: 499,
    quantity: '4 sockets, 1.5 m cord',
    image: 'https://placehold.co/400x400/EAE0F2/5B3577/png?text=Extension%5CnBoard',
  },
];
