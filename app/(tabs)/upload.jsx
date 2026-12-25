import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useExperiences } from '../../context/ExperiencesContext';
import PrimaryButton from '../../components/PrimaryButton';
import TextField from '../../components/TextField';
import { Colors } from '../../constants/colors';
import { CATEGORIES } from '../../lib/categories';
import { DESCRIPTION_MAX, TITLE_MAX, validateExperience } from '../../lib/validation';

const TIPS = [
  { icon: 'heart-outline', text: 'Nazik ve destekleyici bir dil kullanın.' },
  { icon: 'shield-outline', text: 'Ad, telefon ve hastane bilgisi gibi kişisel bilgileri yazmayın.' },
  { icon: 'medkit-outline', text: 'İlaç ya da doz önermeyin; tedavi kişiden kişiye değişir.' },
];

const EMPTY = { title: '', description: '', category: null };

export default function UploadScreen() {
  const router = useRouter();
  const { addExperience } = useExperiences();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  function change(field) {
    return (value) => {
      setForm((f) => ({ ...f, [field]: value }));
      setErrors((e) => ({ ...e, [field]: undefined }));
    };
  }

  function clear() {
    setForm(EMPTY);
    setErrors({});
  }

  function handleSubmit() {
    const found = validateExperience(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    addExperience(form);
    clear();
    router.navigate('/experiences');
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={90}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle} accessibilityRole="header">Hikayenizi yazın</Text>
          <Text style={styles.heroSubtext}>
            Bu sürümde sunucu yok: yazdığınız hikaye yalnızca bu cihazda saklanır, başkasına gönderilmez.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Yazarken</Text>
          {TIPS.map((tip) => (
            <View key={tip.icon} style={styles.tipRow}>
              <View style={styles.tipIcon}>
                <Ionicons name={tip.icon} size={16} color={Colors.primary} />
              </View>
              <Text style={styles.tipText}>{tip.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Siz kimsiniz?</Text>
          <View style={styles.categoryRow}>
            {CATEGORIES.map((c) => {
              const selected = form.category === c.id;
              return (
                <TouchableOpacity
                  key={c.id}
                  onPress={() => change('category')(c.id)}
                  style={[styles.category, selected && styles.categorySelected]}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                >
                  <Text style={[styles.categoryText, selected && styles.categoryTextSelected]}>{c.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={styles.errorText}>{errors.category ?? ''}</Text>

          <TextField
            label="Başlık"
            placeholder="Hikayenize bir başlık verin"
            maxLength={TITLE_MAX}
            showCount
            value={form.title}
            onChangeText={change('title')}
            error={errors.title}
          />
          <TextField
            label="Deneyiminiz"
            placeholder="Neler yaşadınız, size ne yardımcı oldu?"
            multiline
            maxLength={DESCRIPTION_MAX}
            showCount
            value={form.description}
            onChangeText={change('description')}
            error={errors.description}
          />
          <PrimaryButton title="Kaydet" onPress={handleSubmit} style={styles.submitBtn} />
          <PrimaryButton title="Formu temizle" onPress={clear} variant="outline" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 32 },

  hero: {
    backgroundColor: Colors.primary,
    paddingTop: 32,
    paddingBottom: 36,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtext: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 20,
  },

  section: {
    marginHorizontal: 16,
    marginBottom: 16,
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 20,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 14,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  tipIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    paddingTop: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  categoryRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  category: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  categorySelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  categoryText: { fontSize: 14, fontWeight: '600', color: Colors.textSecondary },
  categoryTextSelected: { color: '#FFFFFF' },
  errorText: { fontSize: 12, color: Colors.danger, marginTop: 5, marginBottom: 10 },
  submitBtn: { marginBottom: 10 },
});
