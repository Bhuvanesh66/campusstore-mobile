import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.appName}>CampusStore</Text>
            <View style={styles.openBadge}>
              <Text style={styles.openBadgeText}>Open till 10 PM</Text>
            </View>
          </View>
          <Text style={styles.tagline}>Ready for your next class</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.locationText} numberOfLines={1}>
              North Campus · Hostel Block C
            </Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor="#7A8590"
            accessibilityLabel="Search campus essentials"
          />
        </View>

        <View style={styles.highlightRow}>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>5 min</Text>
            <Text style={styles.highlightLabel}>from your hostel</Text>
          </View>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>Student</Text>
            <Text style={styles.highlightLabel}>friendly prices</Text>
          </View>
          <View style={styles.highlight}>
            <Text style={styles.highlightValue}>Late</Text>
            <Text style={styles.highlightLabel}>exam-week hours</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Everything you need between lectures, labs and late-night study sessions:
            stationery, snacks, study gear, bottles and room essentials.
          </Text>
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
    gap: 16,
  },
  header: {
    backgroundColor: '#1F6F50',
    borderRadius: 20,
    padding: 20,
    gap: 6,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  openBadge: {
    backgroundColor: '#F2B84B',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  openBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#3B2A05',
  },
  tagline: {
    fontSize: 16,
    color: '#E3F1EA',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    backgroundColor: '#14513A',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  locationIcon: {
    fontSize: 14,
  },
  locationText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E4E0D6',
    paddingHorizontal: 14,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    color: '#1F2933',
  },
  highlightRow: {
    flexDirection: 'row',
    gap: 10,
  },
  highlight: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  highlightValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F6F50',
  },
  highlightLabel: {
    fontSize: 12,
    color: '#5B6670',
    textAlign: 'center',
  },
  section: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2933',
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5B6670',
  },
});
