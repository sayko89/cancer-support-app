import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useExperiences } from '../../context/ExperiencesContext';
import ExperienceCard from '../../components/ExperienceCard';
import { Colors } from '../../constants/colors';
import { confirm } from '../../lib/confirm';

export default function ExperiencesScreen() {
  const { experiences, ownCount, deleteExperience } = useExperiences();

  function handleDelete(item) {
    confirm({
      title: 'Hikayeyi sil',
      message: `"${item.title}" bu cihazdan silinecek. Bu işlem geri alınamaz.`,
      action: 'Sil',
      onConfirm: () => deleteExperience(item.id),
    });
  }

  return (
    <FlatList
      style={styles.screen}
      data={experiences}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View style={styles.headerBlock}>
          <Text style={styles.headline} accessibilityRole="header">Deneyim hikayeleri</Text>
          <Text style={styles.subtext}>
            "Örnek" etiketli hikayeler kurgusaldır. Kendi yazdıklarınızı yalnızca siz görürsünüz.
          </Text>
          <View style={styles.countBadge}>
            <Ionicons name="create-outline" size={14} color={Colors.primary} />
            <Text style={styles.countText}>
              {ownCount === 0 ? 'Henüz hikaye yazmadınız' : `${ownCount} hikayeniz var`}
            </Text>
          </View>
        </View>
      }
      renderItem={({ item }) => <ExperienceCard experience={item} onDelete={() => handleDelete(item)} />}
      contentContainerStyle={styles.list}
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
    paddingBottom: 20,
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
    color: '#FFFFFF',
    lineHeight: 20,
    marginBottom: 16,
  },
  countBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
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
});
