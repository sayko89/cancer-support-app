import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { infos } from '../../data/infos';
import { Colors } from '../../constants/colors';

export default function DetailScreen() {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();

  const item = infos.find((info) => info.id === id);

  useEffect(() => {
    if (item) {
      navigation.setOptions({ title: item.title });
    }
  }, [item]);

  if (!item) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={52} color={Colors.textMuted} />
        <Text style={styles.notFoundTitle}>Not Found</Text>
        <Text style={styles.notFoundText}>This information topic could not be found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Card */}
      <View style={styles.headerCard}>
        <View style={styles.iconCircle}>
          <Ionicons name="information-circle" size={30} color="#FFFFFF" />
        </View>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.shortDesc}>{item.shortDescription}</Text>
        <View style={styles.tagRow}>
          <View style={styles.tag}>
            <Ionicons name="book-outline" size={12} color={Colors.primary} />
            <Text style={styles.tagText}>Medical Information</Text>
          </View>
          <View style={styles.tag}>
            <Ionicons name="shield-checkmark-outline" size={12} color={Colors.primary} />
            <Text style={styles.tagText}>Trusted Content</Text>
          </View>
        </View>
      </View>

      {/* Full Content */}
      <View style={styles.contentCard}>
        <Text style={styles.contentHeading}>Full Details</Text>
        <View style={styles.divider} />
        <Text style={styles.contentText}>{item.content}</Text>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimerBox}>
        <Ionicons name="alert-circle-outline" size={16} color="#7A6400" />
        <Text style={styles.disclaimerText}>
          This content is for informational purposes only and does not constitute medical advice.
          Always consult a qualified healthcare professional for diagnosis and treatment.
        </Text>
      </View>

      <View style={styles.bottomPad} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    paddingBottom: 32,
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
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
    marginBottom: 16,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    gap: 5,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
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
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 16,
  },
  contentText: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF8E1',
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 12,
    color: '#7A6400',
    lineHeight: 18,
  },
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
  bottomPad: { height: 20 },
});
