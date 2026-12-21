import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import FloatingCartBar from '@/components/FloatingCartBar';
import CatalogueState from '@/components/CatalogueState';
import { normalizeCategory, type Category, type CategoryRow } from '@/types/category';
import { getSupabase } from '../../../utils/supabase';

export default function HomeScreen() {
  // Controlled input: the TextInput always displays `searchQuery`, and every keystroke
  // updates it through `setSearchQuery`.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    async function loadCategories() {
      try {
        const { data, error: requestError } = await getSupabase()
          .from('category').select('id, name, image').order('name')
          .abortSignal(controller.signal).returns<CategoryRow[]>();
        if (requestError) throw requestError;
        if (active) setCategories((data ?? []).map(normalizeCategory));
      } catch (cause) {
        if (active) setError(controller.signal.aborted
          ? 'The catalogue request timed out. Check your connection and try again.'
          : cause instanceof Error ? cause.message : 'Could not load categories. Check your connection and catalogue permissions.');
      } finally {
        clearTimeout(timeout);
        if (active) setLoading(false);
      }
    }
    void loadCategories();
    return () => { active = false; clearTimeout(timeout); controller.abort(); };
  }, [attempt]);

  // A3: navigation replaces the A2 alert. Every category opens the same dynamic
  // screen, src/app/category/[id].tsx, with its own id as the route parameter.
  function handleCategoryPress(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.appName}>CampusStore</Text>
            <View style={styles.openBadge}>
              <Text style={styles.openBadgeText}>Open till 10 PM</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText} numberOfLines={1}>
              North Campus · Hostel Block C
            </Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8590"
            accessibilityLabel="Search campus essentials"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              hitSlop={8}
              style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <View style={styles.searchPreview}>
            <Text style={styles.searchPreviewText}>
              Searching for: <Text style={styles.searchPreviewQuery}>{trimmedQuery}</Text>
            </Text>
          </View>
        )}

        <View style={styles.highlightRow}>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>5 min</Text>
            <Text style={styles.highlightLabel}>from your hostel</Text>
          </View>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>Student</Text>
            <Text style={styles.highlightLabel}>friendly prices</Text>
          </View>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>Late</Text>
            <Text style={styles.highlightLabel}>exam-week hours</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop by Category</Text>
            {!loading && !error && <Text style={styles.sectionCount}>{categories.length} aisles</Text>}
          </View>
          <Text style={styles.sectionIntro}>
            Everything you need between lectures, labs and late-night study sessions:
            stationery, snacks, study gear, bottles, room essentials and campus merch.
          </Text>
        </View>

        {loading ? (
          <CatalogueState title="Loading categories" loading />
        ) : error ? (
          <CatalogueState title="Cannot load catalogue" message={error} onRetry={() => {
            setLoading(true); setError(null); setCategories([]); setAttempt((value) => value + 1);
          }} />
        ) : categories.length === 0 ? (
          <CatalogueState title="No categories yet" message="The campus shop has not published any aisles yet. Please check back soon." />
        ) : <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.gridItem}>
              <CategoryCard category={category} onPress={handleCategoryPress} />
            </View>
          ))}
        </View>}
      </ScrollView>
      <FloatingCartBar aboveNativeTabs />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F6F4EE',
  },
  content: {
    padding: 16,
    paddingBottom: 96,
    gap: 16,
  },
  header: {
    backgroundColor: '#1F6F50',
    borderRadius: 20,
    padding: 20,
    gap: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  openBadge: {
    backgroundColor: '#F2B84B',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  openBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B2A05',
  },
  tagline: {
    fontSize: 16,
    color: '#E3F1EA',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    backgroundColor: '#14513A',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  locationIcon: {
    fontSize: 14,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E0D6',
    paddingHorizontal: 14,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: '#1F2933',
  },
  clearButton: {
    backgroundColor: '#EEF2EF',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginLeft: 8,
  },
  clearButtonPressed: {
    opacity: 0.6,
  },
  clearButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1F6F50',
  },
  searchPreview: {
    backgroundColor: '#FFF6E0',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#F2B84B',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchPreviewText: {
    fontSize: 15,
    color: '#3B2A05',
  },
  searchPreviewQuery: {
    fontWeight: '800',
  },
  highlightRow: {
    flexDirection: 'row',
    gap: 10,
  },
  highlight: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  highlightValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F6F50',
  },
  highlightLabel: {
    fontSize: 12,
    color: '#5B6670',
    textAlign: 'center',
  },
  section: {
    gap: 6,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2933',
  },
  sectionCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1F6F50',
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6670',
  },
  // Three-column grid: each item takes a third of the row and wraps onto the next line.
  // The negative margin cancels the outer padding of the first and last column.
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  gridItem: {
    width: '33.333%',
    padding: 6,
  },
});
