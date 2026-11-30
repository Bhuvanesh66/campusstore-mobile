import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={`${category.name} category image`}
      />
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4E0D6',
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    // Shown behind the image while it loads, or if the network request fails.
    backgroundColor: '#DCEFE6',
  },
  name: {
    marginTop: 8,
    minHeight: 36,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1F2933',
  },
});
