import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  // `id` comes from the URL, e.g. /category/snacks gives id = 'snacks'.
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find returns the single matching category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  // filter returns every product linked to this category (possibly none).
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // ADD is a placeholder only: no cart state, counters or storage.
  function handleAdd(product: Product) {
    Alert.alert(
      'Cart coming soon',
      `${product.name} (${product.quantity}, ₹${product.price}) can't be added yet. The CampusStore cart is coming soon!`,
    );
  }

  // Case 1: the id does not match any category, so show a "not found" view.
  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundIcon}>🧭</Text>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.notFoundText}>
            There is no CampusStore category with the ID &quot;{id ?? ''}&quot;. It may have
            been renamed or removed.
          </Text>
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={({ pressed }) => [styles.homeButton, pressed && styles.homeButtonPressed]}>
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Case 2: a real category. FlatList shows its products, or the empty message if there are none.
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} onAdd={handleAdd} />
          </View>
        )}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Image
              source={{ uri: category.image }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityLabel={`${category.name} category image`}
            />
            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>{category.name}</Text>
              <Text style={styles.heroSubtitle}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} on
                this shelf
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyTitle}>Shelf restocking</Text>
            <Text style={styles.emptyText}>
              {category.name} is a real CampusStore category, but it has no products yet.
              New stock arrives soon, so check back later.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F4EE',
  },
  listContent: {
    padding: 16,
  },
  // Applied to each row of two cards.
  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  cell: {
    width: '48.5%',
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E4E0D6',
  },
  heroImage: {
    width: 84,
    height: 84,
    borderRadius: 14,
    backgroundColor: '#DCEFE6',
  },
  heroText: {
    flex: 1,
    gap: 4,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1F2933',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#5B6670',
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: '#FFF6E0',
    borderRadius: 18,
    paddingVertical: 32,
    paddingHorizontal: 20,
    gap: 8,
    borderWidth: 1,
    borderColor: '#F2DDA4',
  },
  emptyIcon: {
    fontSize: 40,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#3B2A05',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#3B2A05',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 10,
  },
  notFoundIcon: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2933',
  },
  notFoundText: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: '#5B6670',
  },
  homeButton: {
    marginTop: 8,
    backgroundColor: '#1F6F50',
    borderRadius: 999,
    paddingHorizontal: 22,
    paddingVertical: 12,
  },
  homeButtonPressed: {
    opacity: 0.8,
  },
  homeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
