import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import QuantitySelector from '@/components/QuantitySelector';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/types/cart';
import { getLineAmount } from '@/utils/cart';
import { formatPrice } from '@/utils/currency';

export default function CartItemCard({ item }: { item: CartItem }) {
  const { product, count } = item;
  const { addToCart, decrementQuantity, removeFromCart } = useCart();
  return (
    <View style={styles.card} testID={`cart-item-${product.id}`}>
      <View style={styles.details}>
        <Image source={{ uri: product.image }} style={styles.image}
          accessibilityLabel={`${product.name} product image`} />
        <View style={styles.description}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.pack}>{product.quantity} · {formatPrice(product.price)} each</Text>
          <Text style={styles.subtotal}>{formatPrice(getLineAmount(item))} line total</Text>
        </View>
      </View>
      <View style={styles.actions}>
        <QuantitySelector name={product.name} count={count}
          onMinus={() => decrementQuantity(product.id)} onPlus={() => addToCart(product)} />
        <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${product.name}`}
          onPress={() => removeFromCart(product.id)} style={styles.remove}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: '#E4E0D6', marginBottom: 12, gap: 10 },
  details: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  image: { width: 64, height: 64, borderRadius: 12, backgroundColor: '#EEF2EF' },
  description: { flex: 1, gap: 4 },
  name: { fontSize: 15, fontWeight: '700', color: '#1F2933' },
  pack: { fontSize: 13, color: '#5B6670' },
  subtotal: { fontSize: 15, fontWeight: '700', color: '#1F6F50' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  remove: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 10 },
  removeText: { color: '#9A312D', fontWeight: '700' },
});
