import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/currency';

export default function FloatingCartBar() {
  const { totalItems, totalAmount } = useCart();
  if (totalItems === 0) return null;

  const count = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
  const amount = formatPrice(totalAmount);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`View Cart, ${count}, ${amount}`}
      onPress={() => router.push('/cart')} style={({ pressed }) => [styles.bar, pressed && styles.pressed]}>
      <View>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.amount}>{amount}</Text>
      </View>
      <Text style={styles.action}>View Cart ›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    marginHorizontal: 16, marginVertical: 8, borderRadius: 16, paddingHorizontal: 16,
    paddingVertical: 12, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center',
    justifyContent: 'space-between', gap: 8, backgroundColor: '#1F6F50',
  },
  pressed: { backgroundColor: '#14513A' },
  count: { color: '#E3F1EA', fontWeight: '600' },
  amount: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
  action: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
