import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  name: string;
  count: number;
  onMinus: () => void;
  onPlus: () => void;
};

export default function QuantitySelector({ name, count, onMinus, onPlus }: Props) {
  return (
    <View style={styles.selector}>
      <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${name}`}
        onPress={onMinus} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.symbol}>−</Text>
      </Pressable>
      <Text accessibilityLabel={`${name}, ${count} selected`} accessibilityLiveRegion="polite"
        style={styles.count}>{count}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel={`Increase ${name}`}
        onPress={onPlus} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.symbol}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  selector: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  button: { width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 10, backgroundColor: '#E7F2EC' },
  pressed: { backgroundColor: '#C9E4D6' },
  symbol: { fontSize: 22, fontWeight: '700', color: '#1F6F50' },
  count: { minWidth: 22, textAlign: 'center', fontWeight: '700', color: '#1F2933' },
});
