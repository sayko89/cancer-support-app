import { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { infos } from '../../data/infos';
import InfoCard from '../../components/InfoCard';
import { Colors } from '../../constants/colors';
import { useSession } from '../../context/SessionContext';
import { searchInfos } from '../../lib/search';

const SHORTCUTS = [
  { icon: 'people-outline', label: 'Hikayeleri oku', href: '/experiences' },
  { icon: 'create-outline', label: 'Hikaye yaz', href: '/upload' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useSession();
  const [query, setQuery] = useState('');
  const results = searchInfos(infos, query);

  // Bileşen değil öğe olarak veriliyor; aksi hâlde her harfte arama kutusu odağı kaybeder.
  const header = (
    <>
      <View style={styles.welcomeBanner}>
        <Text style={styles.welcomeGreeting}>Hoş geldiniz{user ? `, ${user.name.split(' ')[0]}` : ''}</Text>
        <Text style={styles.welcomeTitle} accessibilityRole="header">Neyi öğrenmek istersiniz?</Text>
        <View style={styles.search}>
          <Ionicons name="search" size={18} color={Colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Konularda ara: ağrı, beslenme…"
            placeholderTextColor={Colors.textMuted}
            accessibilityLabel="Konularda ara"
            autoCorrect={false}
            returnKeyType="search"
            value={query}
            onChangeText={setQuery}
          />
          {query !== '' && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Aramayı temizle"
            >
              <Ionicons name="close-circle" size={18} color={Colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.featureRow}>
          {SHORTCUTS.map((s) => (
            <TouchableOpacity
              key={s.href}
              style={styles.featureChip}
              onPress={() => router.navigate(s.href)}
              accessibilityRole="button"
            >
              <Ionicons name={s.icon} size={15} color={Colors.primary} />
              <Text style={styles.featureLabel}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <Text style={styles.sectionLabel}>
        {query.trim() ? `${results.length} sonuç` : `${infos.length} bilgi konusu`}
      </Text>
    </>
  );

  return (
    <FlatList
      style={styles.screen}
      data={results}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={header}
      renderItem={({ item }) => (
        <InfoCard
          title={item.title}
          shortDescription={item.shortDescription}
          icon={item.icon}
          onPress={() => router.push(`/detail/${item.id}`)}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>"{query.trim()}" için konu bulunamadı. Daha kısa bir kelime deneyin.</Text>
      }
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    paddingBottom: 24,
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
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 32,
    marginBottom: 10,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  searchInput: { flex: 1, minWidth: 0, fontSize: 15, color: Colors.textPrimary, paddingVertical: 12, outlineStyle: 'none' },
  featureRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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

  /* Section label */
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    marginHorizontal: 20,
    marginBottom: 12,
  },

  empty: { marginHorizontal: 20, fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
});
