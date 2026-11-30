import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore CampusStore</Text>
        <Text style={styles.intro}>
          Your campus corner shop, in your pocket. Browse what is on the shelves before
          you walk over.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Store hours</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Monday to Saturday</Text>
            <Text style={styles.rowValue}>8 AM – 10 PM</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Sunday</Text>
            <Text style={styles.rowValue}>10 AM – 8 PM</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Exam weeks</Text>
            <Text style={styles.rowValue}>Open till midnight</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Where to find us</Text>
          <Text style={styles.cardText}>
            Ground floor of Hostel Block C, next to the North Campus library gate.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>How browsing works</Text>
          <Text style={styles.cardText}>1. Search or pick a category on Home.</Text>
          <Text style={styles.cardText}>2. Check prices and pack sizes.</Text>
          <Text style={styles.cardText}>3. Walk over and pick up what you need.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Route checks</Text>
          <Text style={styles.cardText}>
            Opens the category screen with an ID that does not exist, to show how the app
            handles a broken link.
          </Text>
          <Pressable
            onPress={() => router.push({ pathname: '/category/[id]', params: { id: '999' } })}
            accessibilityRole="button"
            accessibilityLabel="Open an unknown category"
            style={({ pressed }) => [styles.checkButton, pressed && styles.checkButtonPressed]}>
            <Text style={styles.checkButtonText}>Open /category/999</Text>
          </Pressable>
        </View>
      </ScrollView>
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
    paddingBottom: 96,
    gap: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1F2933',
  },
  intro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6670',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E4E0D6',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1F6F50',
  },
  cardText: {
    fontSize: 15,
    lineHeight: 21,
    color: '#1F2933',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowLabel: {
    fontSize: 15,
    color: '#5B6670',
  },
  rowValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2933',
  },
  checkButton: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#1F6F50',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  checkButtonPressed: {
    backgroundColor: '#DCEFE6',
  },
  checkButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F6F50',
  },
});
