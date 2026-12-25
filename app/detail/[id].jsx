import { View, Text, ScrollView, StyleSheet, Linking, TouchableOpacity } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { infos } from '../../data/infos';
import Notice from '../../components/Notice';
import { Colors } from '../../constants/colors';

function Section({ heading, text, items }) {
  return (
    <View style={styles.section}>
      {heading && <Text style={styles.contentHeading} accessibilityRole="header">{heading}</Text>}
      {text && <Text style={styles.contentText}>{text}</Text>}
      {items?.map((item) => (
        <View key={item} style={styles.itemRow}>
          <Text style={styles.bullet}>•</Text>
          <Text style={[styles.contentText, styles.itemText]}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const item = infos.find((info) => info.id === id);

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={52} color={Colors.textMuted} />
        <Text style={styles.notFoundTitle}>Konu bulunamadı</Text>
        <Text style={styles.notFoundText}>Bu adreste bir bilgi konusu yok.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: item.title }} />
      <View style={styles.headerCard}>
        <View style={styles.iconCircle}>
          <Ionicons name={item.icon} size={28} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.shortDesc}>{item.shortDescription}</Text>
      </View>

      {item.alert && <Notice urgent>{item.alert}</Notice>}

      <View style={styles.contentCard}>
        {item.sections.map((section, i) => (
          <Section key={i} {...section} />
        ))}
        <TouchableOpacity
          onPress={() => Linking.openURL(item.source.url)}
          style={styles.source}
          accessibilityRole="link"
        >
          <Ionicons name="open-outline" size={16} color={Colors.primary} />
          <Text style={styles.sourceText}>Daha fazlası (İngilizce) · {item.source.label}</Text>
        </TouchableOpacity>
      </View>

      <Notice>
        Bu metin genel bilgi verir ve bir hekim tarafından incelenmedi. Tanı ve tedavi için doktorunuza danışın.
      </Notice>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerCard: {
    backgroundColor: Colors.primary,
    padding: 24,
    paddingTop: 28,
    paddingBottom: 32,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 18,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 27,
    marginBottom: 10,
  },
  shortDesc: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
  },
  contentCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  contentHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  contentText: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  section: { marginBottom: 18 },
  itemRow: { flexDirection: 'row', gap: 8, marginTop: 6 },
  bullet: { fontSize: 15, lineHeight: 24, color: Colors.primary },
  itemText: { flex: 1 },
  source: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 14,
  },
  sourceText: { flex: 1, fontSize: 13, fontWeight: '600', color: Colors.primary, lineHeight: 19 },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    backgroundColor: Colors.background,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: 16,
    marginBottom: 8,
  },
  notFoundText: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
