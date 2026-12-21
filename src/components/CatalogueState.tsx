import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  message?: string;
  loading?: boolean;
  onRetry?: () => void;
};

export default function CatalogueState({ title, message, loading, onRetry }: Props) {
  return (
    <View style={styles.card} accessibilityLiveRegion="polite">
      {loading && <ActivityIndicator size="large" color="#1F6F50" />}
      <Text style={styles.title}>{title}</Text>
      {message && <Text style={styles.message}>{message}</Text>}
      {onRetry && (
        <Pressable onPress={onRetry} accessibilityRole="button" style={styles.button}>
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 24, gap: 12, alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16 },
  title: { fontSize: 19, fontWeight: '700', color: '#1F2933', textAlign: 'center' },
  message: { fontSize: 15, lineHeight: 22, color: '#5B6670', textAlign: 'center' },
  button: { backgroundColor: '#1F6F50', borderRadius: 12, paddingHorizontal: 20, paddingVertical: 12 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
