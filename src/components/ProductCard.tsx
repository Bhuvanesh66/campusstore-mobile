import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import QuantitySelector from '@/components/QuantitySelector';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';
import { formatPrice } from '@/utils/currency';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel={`${product.name} product image`}
      />

      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity} numberOfLines={1}>
        {product.quantity}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
        {count > 0 ? (
          <QuantitySelector name={product.name} count={count}
            onMinus={() => decrementQuantity(product.id)} onPlus={() => addToCart(product)} />
        ) : (
          <Pressable
            onPress={() => addToCart(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            hitSlop={6}
            style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}>
            <Text style={styles.addButtonText}>ADD</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E4E0D6',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    // Shown behind the image while it loads, or if the network request fails.
    backgroundColor: '#EEF2EF',
  },
  name: {
    marginTop: 8,
    // Room for exactly two lines, so cards in the same row line up.
    minHeight: 40,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
    color: '#1F2933',
  },
  quantity: {
    marginTop: 2,
    fontSize: 12,
    color: '#5B6670',
  },
  footer: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2933',
  },
  addButton: {
    borderWidth: 1.5,
    borderColor: '#1F6F50',
    backgroundColor: '#E7F2EC',
    borderRadius: 10,
    paddingHorizontal: 14,
    minHeight: 44,
    justifyContent: 'center',
  },
  addButtonPressed: {
    backgroundColor: '#C9E4D6',
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1F6F50',
  },
});
