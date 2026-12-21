import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, FlatList, Image, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CatalogueState from '@/components/CatalogueState';
import ProductCard from '@/components/ProductCard';
import { normalizeCategory, type Category, type CategoryRow } from '@/types/category';
import { normalizeProduct, type Product, type ProductRow } from '@/types/product';
import { isCategoryId, padGrid } from '@/utils/catalogue';
import { getSupabase } from '../../../utils/supabase';

type Catalogue = {
  routeId: string;
  loading: boolean;
  category: Category | null;
  products: Product[];
  error: string | null;
};

export default function CategoryScreen() {
  const { id: routeId } = useLocalSearchParams<{ id: string | string[] }>();
  const id = typeof routeId === 'string' ? routeId : '';
  // A fresh component instance resets all request state on every ID change,
  // including switching A -> B -> A before B's request has completed.
  return <CategoryCatalogue key={id} id={id} />;
}

function CategoryCatalogue({ id }: { id: string }) {
  const router = useRouter();
  const [attempt, setAttempt] = useState(0);
  const [catalogue, setCatalogue] = useState<Catalogue>({
    routeId: id, loading: true, category: null, products: [], error: null,
  });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const empty = { routeId: id, category: null, products: [], error: null };
    if (!isCategoryId(id)) {
      return () => { active = false; controller.abort(); };
    }
    const timeout = setTimeout(() => controller.abort(), 15000);
    async function loadCatalogue() {
      try {
        const supabase = getSupabase();
        const [categoryResult, productsResult] = await Promise.all([
          supabase.from('category').select('id, name, image').eq('id', id)
            .abortSignal(controller.signal).maybeSingle<CategoryRow>(),
          supabase.from('products').select('id, name, image, category_id, quantity, price')
            .eq('category_id', id).order('id').abortSignal(controller.signal).returns<ProductRow[]>(),
        ]);
        if (categoryResult.error) throw categoryResult.error;
        if (productsResult.error) throw productsResult.error;
        if (active) setCatalogue({
          routeId: id, loading: false, error: null,
          category: categoryResult.data ? normalizeCategory(categoryResult.data) : null,
          products: categoryResult.data ? (productsResult.data ?? []).map(normalizeProduct) : [],
        });
      } catch (cause) {
        if (active) setCatalogue({ ...empty, loading: false, error: controller.signal.aborted
          ? 'The catalogue request timed out. Check your connection and try again.'
          : cause instanceof Error ? cause.message : 'Could not load this shelf. Check your connection and catalogue permissions.' });
      } finally {
        clearTimeout(timeout);
      }
    }
    void loadCatalogue();
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [id, attempt]);

  // Hide the previous route immediately, including the render before effect cleanup.
  const current = catalogue.routeId === id;
  const category = current ? catalogue.category : null;
  const categoryProducts = current ? catalogue.products : [];
  const loading = isCategoryId(id) && (!current || catalogue.loading);
  const error = current ? catalogue.error : null;

  function handleAdd(product: Product) {
    const message = `${product.name} (${product.quantity}, ₹${product.price}) can't be added yet. The CampusStore cart is coming soon!`;
    if (Platform.OS === 'web') {
      globalThis.alert(message);
      return;
    }
    Alert.alert('Cart coming soon', message);
  }

  if (loading || error || !category) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFound}>
          {loading ? <CatalogueState title="Loading shelf" loading />
            : error ? <CatalogueState title="Cannot load shelf" message={error} onRetry={() => {
              setCatalogue({ routeId: id, loading: true, category: null, products: [], error: null });
              setAttempt((value) => value + 1);
            }} />
            : <CatalogueState title="Category not found" message={'There is no CampusStore category with the ID "' + id + '". It may have been removed.'} />}
          <Pressable onPress={() => router.canGoBack() ? router.back() : router.replace('/')}
            accessibilityRole="button" accessibilityLabel="Back to Home"
            style={({ pressed }) => [styles.homeButton, pressed && styles.homeButtonPressed]}>
            <Text style={styles.homeButtonText}>Back to Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category.name }} />
      <FlatList<Product | null>
        key={id}
        data={padGrid(categoryProducts)}
        renderItem={({ item }) => item ? (
          <View style={styles.cell}><ProductCard product={item} onAdd={handleAdd} /></View>
        ) : <View style={styles.cell} accessible={false} importantForAccessibility="no-hide-descendants" />}
        keyExtractor={(item) => item ? item.id : 'layout-only-empty-cell'}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Image source={{ uri: category.image }} style={styles.heroImage} resizeMode="cover"
              accessibilityLabel={category.name + ' category image'} />
            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>{category.name}</Text>
              <Text style={styles.heroSubtitle}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'} on this shelf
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
