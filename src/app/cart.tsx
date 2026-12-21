import { router } from 'expo-router';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CartItemCard from '@/components/CartItemCard';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/currency';

export default function CartScreen() {
  const { cartItems, totalItems, totalAmount, clearCart } = useCart();
  const empty = cartItems.length === 0;

  function confirmClear() {
    const message = 'Remove all items from your cart?';
    if (Platform.OS === 'web') {
      if (globalThis.confirm(message)) clearCart();
      return;
    }
    Alert.alert('Clear cart?', message, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear Cart', style: 'destructive', onPress: clearCart },
    ]);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => <CartItemCard item={item} />}
        contentContainerStyle={[styles.list, empty && styles.emptyList]}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.title}>Your cart is empty</Text>
            <Text style={styles.emptyText}>Browse the campus shelves to get started.</Text>
            <Pressable onPress={() => router.dismissTo('/')} accessibilityRole="button" style={styles.button}>
              <Text style={styles.buttonText}>Start Shopping</Text>
            </Pressable>
          </View>
        }
        ListFooterComponent={empty ? undefined : (
          <View style={styles.bill}>
            <Text style={styles.title}>Cart total</Text>
            <Text accessibilityLiveRegion="polite" style={styles.total}>
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · {formatPrice(totalAmount)}
            </Text>
            <Pressable onPress={confirmClear} accessibilityRole="button" style={styles.clear}>
              <Text style={styles.clearText}>Clear Cart</Text>
            </Pressable>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F6F4EE' },
  list: { padding: 16, paddingBottom: 24 },
  emptyList: { flexGrow: 1, justifyContent: 'center' },
  empty: { alignItems: 'center', gap: 14, padding: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#1F2933' },
  emptyText: { fontSize: 15, color: '#5B6670', textAlign: 'center' },
  bill: { padding: 16, borderRadius: 16, backgroundColor: '#FFFFFF', gap: 8, borderWidth: 1, borderColor: '#E4E0D6' },
  total: { fontSize: 19, color: '#1F6F50', fontWeight: '800' },
  button: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 10, backgroundColor: '#1F6F50' },
  buttonText: { fontWeight: '700', color: '#FFFFFF' },
  clear: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  clearText: { color: '#9A312D', fontWeight: '700' },
});
