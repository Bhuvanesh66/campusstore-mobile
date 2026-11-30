# CampusStore: Viva Answers

Short answers to the 10 classroom viva prompts. Each one points to where the idea appears in this project.

## 1. Why does a React Native screen use `Text` instead of raw text inside `View`?

React Native has no HTML. A `View` is a native layout box (an Android `ViewGroup` or iOS `UIView`) and cannot draw characters itself. Only `<Text>` maps to a native text element (`TextView` or `UILabel`) that knows about fonts, colour and line wrapping. Putting a raw string directly inside a `View` causes the error *"Text strings must be rendered within a `<Text>` component"*. That's why every label in CampusStore, even the 📍 icon in the location row, sits inside `<Text>`.

## 2. Why is the search `TextInput` called "controlled"?

Its displayed value comes from React state, not from the input itself. In `src/app/(tabs)/index.tsx`:

```tsx
const [searchQuery, setSearchQuery] = useState('');
<TextInput value={searchQuery} onChangeText={setSearchQuery} />
```

Each keystroke calls `setSearchQuery`, React re-renders, and the input shows the new `searchQuery`. Because the state is the single source of truth, the Clear button can empty the box with `setSearchQuery('')`. The same state also drives conditional UI: the Clear button and the "Searching for: ..." preview.

## 3. Why use `Category[]` and `Product[]` rather than untyped objects?

The types describe exactly which fields each object must have and what type each field is. TypeScript then catches mistakes before the app runs: a missing `image`, a misspelt `categoryId`, or a price written as the string `"60"` instead of the number `60`. Components get the same protection. `ProductCard` declares `product: Product`, so passing it a category fails type-checking, and editors can autocomplete `product.price`.

## 4. Why does `product.categoryId` refer to `category.id`?

It is the link between the two lists, like a foreign key. Each product stores the `id` of the one category it belongs to, so the category screen can find its products with `products.filter((product) => product.categoryId === id)`. Storing the ID instead of the category name keeps the data consistent. Renaming "Study Gear" changes only `name`; the `id` `'study-gear'`, the URLs and the product links all stay valid.

## 5. What happens if a route uses an unknown category ID?

`/category/999` still opens the same `[id].tsx` screen, because the route matches any ID. Then `categories.find((item) => item.id === id)` returns `undefined`. The screen checks for that (`if (!category)`) and renders a **Category not found** view with a Back to Home button, instead of crashing on `category.name`. The header title uses `category?.name ?? 'Category'`, so it falls back to "Category". This is different from Campus Merch, a real category with zero products, which shows the FlatList empty state.

## 6. Why is `router.push` called inside a press callback?

Navigation should happen only when the user taps, not every time the screen renders. The callback runs only on press:

```tsx
function handleCategoryPress(category: Category) {
  router.push({ pathname: '/category/[id]', params: { id: category.id } });
}
<CategoryCard category={category} onPress={handleCategoryPress} />
```

Calling `router.push(...)` directly in the component body would navigate during render, which loops or crashes. The callback also receives the tapped `category`, so each card pushes its own `id`.

## 7. Why `find` for the category but `filter` for products?

A category ID matches **at most one** category, so `find` returns that single object (or `undefined`). One category has **many** products, so `filter` returns a new array of all matches. That array may be empty, which is the Campus Merch case.

## 8. What does `renderItem` receive and what does `keyExtractor` return?

`renderItem` receives an object describing one row item. The project destructures `item`, which is one `Product`: `renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}`. The object also includes `index` and `separators`. `keyExtractor` receives an item and must return a **unique, stable string** key, here `item.id` (for example `'p4'`). FlatList uses the key to track which row is which as it recycles and updates rows.

## 9. When would `FlatList` be better than `ScrollView` + `map`?

`ScrollView` + `map` renders every item at once. That's fine for a handful of items, like the 6 category cards on Home. `FlatList` renders items lazily, only those on or near the screen, and keeps memory steady as the list grows. It is better for long or growing lists such as a product catalog. It also gives list features for free: `numColumns` grids, `ListHeaderComponent`, `ListEmptyComponent`, and keys via `keyExtractor`.

## 10. Why is ADD only an `Alert` in this two-class project?

A real cart needs things outside the Class 1–2 syllabus: shared state across screens (Context or Redux), quantity management, persistence (AsyncStorage or a backend), and checkout or payments. The assignment asks for a browsing app. So ADD shows a product-specific `Alert` ("Cart coming soon") to prove the typed `onAdd(product)` callback reaches the right product, without inventing an untaught cart feature.
