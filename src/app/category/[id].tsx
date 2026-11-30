import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  // `id` comes from the URL, e.g. /category/snacks gives id = 'snacks'.
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // find returns the single matching category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.hero}>
            <Image
              source={{ uri: category.image }}
              style={styles.heroImage}
              resizeMode="cover"
              accessibilityLabel={`${category.name} category image`}
            />
            <View style={styles.heroText}>
              <Text style={styles.heroTitle}>{category.name}</Text>
              <Text style={styles.heroSubtitle}>Category ID: {category.id}</Text>
            </View>
          </View>

          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderTitle}>Products coming next</Text>
            <Text style={styles.placeholderText}>
              The {category.name} shelf is being stocked. Product cards for this category
              arrive in the next update.
            </Text>
          </View>
        </ScrollView>
      ) : (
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
      )}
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
    gap: 16,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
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
  placeholderCard: {
    backgroundColor: '#FFF6E0',
    borderRadius: 16,
    padding: 16,
    gap: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#F2B84B',
  },
  placeholderTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#3B2A05',
  },
  placeholderText: {
    fontSize: 15,
    lineHeight: 21,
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
