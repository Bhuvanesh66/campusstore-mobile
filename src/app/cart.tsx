import { StyleSheet, Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/currency';

export default function CartScreen() {
  const { totalItems, totalAmount } = useCart();
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Your cart</Text>
      <Text>{totalItems} selected · {formatPrice(totalAmount)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, gap: 8 },
  title: { fontSize: 26, fontWeight: '800', color: '#1F2933' },
});
