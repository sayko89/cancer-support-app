import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { getCategory } from '../lib/categories';
import { formatDate } from '../lib/date';

export default function ExperienceCard({ experience, onDelete }) {
  const { title, description, author, date, mine } = experience;
  const category = getCategory(experience.category);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: category.bg }]}>
          <Text style={[styles.badgeText, { color: category.text }]}>{category.label}</Text>
        </View>
        <Text style={styles.date}>{formatDate(date)}</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.footer}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={14} color={Colors.primary} />
        </View>
        <Text style={styles.author}>{mine ? 'Siz' : `${author} · Örnek`}</Text>
        {mine && (
          <TouchableOpacity
            onPress={onDelete}
            hitSlop={10}
            style={styles.delete}
            accessibilityRole="button"
            accessibilityLabel={`"${title}" hikayesini sil`}
          >
            <Ionicons name="trash-outline" size={16} color={Colors.danger} />
            <Text style={styles.deleteText}>Sil</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 14,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  date: {
    fontSize: 12,
    color: Colors.textMuted,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 8,
    lineHeight: 22,
  },
  description: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: 14,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 12,
  },
  avatarCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  delete: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  deleteText: { fontSize: 13, fontWeight: '600', color: Colors.danger },
  author: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
