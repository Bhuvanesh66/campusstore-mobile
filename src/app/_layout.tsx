import { Stack } from 'expo-router';

import { CartProvider } from '@/context/CartContext';

// Keep the tabs underneath every stacked screen, even when a category is opened
// directly from a link (for example /category/999). That way Back always has a
// Home screen to return to.
export const unstable_settings = {
  anchor: '(tabs)',
};

// Root navigator. The (tabs) group is the first screen in the stack; the category
// detail screen is pushed on top of it, so the Back button returns to the tabs.
export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#1F6F50' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#F6F4EE' },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
      </Stack>
    </CartProvider>
  );
}
