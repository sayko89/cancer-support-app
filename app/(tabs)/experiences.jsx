import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useExperiences } from '../../context/ExperiencesContext';
import ExperienceCard from '../../components/ExperienceCard';
import { Colors } from '../../constants/colors';

function EmptyState() {
  return (
    <View style={styles.emptyContainer}>
      <Ionicons name="chatbubbles-outline" size={52} color={Colors.textMuted} />
      <Text style={styles.emptyTitle}>No experiences yet</Text>
      <Text style={styles.emptyText}>
        Be the first to share your story using the + button below.
      </Text>
    </View>
  );
}

function ListHeader({ count }) {
  return (
    <View style={styles.headerBlock}>
      <Text style={styles.headline}>Community Stories</Text>
      <Text style={styles.subtext}>
        Real experiences shared by patients, survivors, and caregivers.
      </Text>
      <View style={styles.countBadge}>
        <Ionicons name="people" size={14} color={Colors.primary} />
        <Text style={styles.countText}>{count} {count === 1 ? 'story' : 'stories'} shared</Text>
      </View>
    </View>
  );
}

export default function ExperiencesScreen() {
  const { experiences } = useExperiences();

  return (
    <View style={styles.screen}>
      <FlatList
        data={experiences}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<ListHeader count={experiences.length} />}
        renderItem={({ item }) => (
          <ExperienceCard
            title={item.title}
            description={item.description}
            author={item.author}
            date={item.date}
            category={item.category}
          />
        )}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={<View style={{ height: 20 }} />}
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
    flexGrow: 1,
  },
  headerBlock: {
    backgroundColor: Colors.primary,
    paddingTop: 28,
    paddingBottom: 32,
    paddingHorizontal: 20,
    marginBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headline: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    lineHeight: 20,
    marginBottom: 16,
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
  },
  countText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textSecondary,
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
