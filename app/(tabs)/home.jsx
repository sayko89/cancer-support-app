import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { infos } from '../../data/infos';
import InfoCard from '../../components/InfoCard';
import { Colors } from '../../constants/colors';

// Quick-access feature highlights shown below the welcome text
const FEATURES = [
  { icon: 'book-outline', label: 'Bilgi Konuları' },
  { icon: 'people-outline', label: 'Deneyimler' },
  { icon: 'chatbubble-ellipses-outline', label: 'Hikaye Paylaş' },
];

function ListHeader() {
  return (
    <>
      {/* ── Welcome banner ── */}
      <View style={styles.welcomeBanner}>
        <Text style={styles.welcomeGreeting}>Hoş Geldiniz 👋</Text>
        <Text style={styles.welcomeTitle}>Kanser Destek Merkezi</Text>
        <Text style={styles.welcomeSubtitle}>
          Tanı, tedavi ve iyileşme süreçleri hakkında güvenilir bilgilere ulaşın;
          deneyimlerinizi toplulukla paylaşın.
        </Text>

        {/* Feature chips */}
        <View style={styles.featureRow}>
          {FEATURES.map((f) => (
            <View key={f.label} style={styles.featureChip}>
              <Ionicons name={f.icon} size={15} color={Colors.primary} />
              <Text style={styles.featureLabel}>{f.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* ── Stats strip ── */}
      <View style={styles.statsStrip}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{infos.length}</Text>
          <Text style={styles.statLabel}>Konu</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>100%</Text>
          <Text style={styles.statLabel}>Ücretsiz</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>7/24</Text>
          <Text style={styles.statLabel}>Erişilebilir</Text>
        </View>
      </View>

      {/* ── Section label ── */}
      <Text style={styles.sectionLabel}>Bilgi Konuları</Text>
    </>
  );
}

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.screen}>
      <FlatList
        data={infos}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<ListHeader />}
        renderItem={({ item }) => (
          <InfoCard
            title={item.title}
            shortDescription={item.shortDescription}
            onPress={() => router.push(`/detail/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={styles.listFooter} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    paddingTop: 0,
  },

  /* Welcome banner */
  welcomeBanner: {
    backgroundColor: Colors.primary,
    paddingTop: 32,
    paddingBottom: 28,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 16,
  },
  welcomeGreeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.82)',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  welcomeTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 32,
    marginBottom: 10,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 21,
    marginBottom: 18,
  },
  featureRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 5,
  },
  featureLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },

  /* Stats strip */
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: Colors.border,
  },

  /* Section label */
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  listFooter: { height: 24 },
});
