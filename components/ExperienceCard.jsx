import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

const categoryColors = {
  Survivor: { bg: '#E8F5E9', text: '#2E7D32' },
  Caregiver: { bg: '#E3F2FD', text: '#1565C0' },
  Patient: { bg: '#FFF8E1', text: '#F57F17' },
  Personal: { bg: '#F3E5F5', text: '#6A1B9A' },
};

export default function ExperienceCard({ title, description, author, date, category }) {
  const catStyle = categoryColors[category] || categoryColors.Patient;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.badge, { backgroundColor: catStyle.bg }]}>
          <Text style={[styles.badgeText, { color: catStyle.text }]}>{category}</Text>
        </View>
        <Text style={styles.date}>{date}</Text>
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.footer}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={14} color={Colors.primary} />
        </View>
        <Text style={styles.author}>{author}</Text>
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
    shadowColor: '#1a5e56',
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
    letterSpacing: 0.4,
    textTransform: 'uppercase',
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
  author: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
});
