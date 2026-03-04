import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useExperiences } from '../../context/ExperiencesContext';
import PrimaryButton from '../../components/PrimaryButton';
import { Colors } from '../../constants/colors';

const TIPS = [
  { icon: 'heart-outline', text: 'Yazınızda nazik ve destekleyici olun.' },
  { icon: 'shield-outline', text: 'Gizliliğinizi koruyun — kişisel bilgilerinizi paylaşmaktan kaçının.' },
  { icon: 'people-outline', text: 'Hikayeniz başkalarına umut olabilir.' },
];

export default function UploadScreen() {
  const router = useRouter();
  const { addExperience } = useExperiences();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Lütfen bir başlık girin.';
    else if (title.trim().length < 5) newErrors.title = 'Başlık en az 5 karakter olmalıdır.';
    if (!description.trim()) newErrors.description = 'Lütfen deneyiminizi yazın.';
    else if (description.trim().length < 20)
      newErrors.description = 'Lütfen en az 20 karakter yazın.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;

    addExperience(title.trim(), description.trim());

    // Show inline success banner, then navigate automatically
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setTitle('');
      setDescription('');
      setErrors({});
      router.push('/(tabs)/experiences');
    }, 1800);
  }

  function handleClear() {
    setTitle('');
    setDescription('');
    setErrors({});
    setSuccess(false);
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="create" size={32} color="#FFFFFF" />
          </View>
          <Text style={styles.heroTitle}>Hikayeni Paylaş</Text>
          <Text style={styles.heroSubtext}>
            Deneyiminiz, benzer bir süreçten geçen birine gerçek bir fark yaratabilir.
          </Text>
        </View>

        {/* ── Inline success banner ── */}
        {success && (
          <View style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={22} color={Colors.success} />
            <View style={styles.successTextGroup}>
              <Text style={styles.successTitle}>Hikayeniz Paylaşıldı! 🎉</Text>
              <Text style={styles.successSub}>Deneyimler ekranına yönlendiriliyorsunuz…</Text>
            </View>
          </View>
        )}

        {/* Guidelines */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Topluluk Kuralları</Text>
          {TIPS.map((tip, i) => (
            <View key={i} style={styles.tipRow}>
              <View style={styles.tipIcon}>
                <Ionicons name={tip.icon} size={16} color={Colors.primary} />
              </View>
              <Text style={styles.tipText}>{tip.text}</Text>
            </View>
          ))}
        </View>

        {/* Form */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hikayeniz</Text>

          {/* Title */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Başlık</Text>
            <View style={[styles.inputWrapper, errors.title && styles.inputError]}>
              <TextInput
                style={styles.input}
                placeholder="Hikayenize anlamlı bir başlık verin…"
                placeholderTextColor={Colors.textMuted}
                value={title}
                onChangeText={(t) => {
                  setTitle(t);
                  if (errors.title) setErrors((e) => ({ ...e, title: null }));
                }}
                maxLength={80}
                editable={!success}
              />
            </View>
            <View style={styles.inputMeta}>
              {errors.title ? <Text style={styles.errorText}>{errors.title}</Text> : <View />}
              <Text style={styles.charCount}>{title.length}/80</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Deneyiminiz</Text>
            <View style={[styles.textareaWrapper, errors.description && styles.inputError]}>
              <TextInput
                style={styles.textarea}
                placeholder="Yolculuğunuzu, size yardımcı olanları ya da benzer durumda olanlara mesajınızı yazın…"
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={8}
                textAlignVertical="top"
                value={description}
                onChangeText={(t) => {
                  setDescription(t);
                  if (errors.description) setErrors((e) => ({ ...e, description: null }));
                }}
                maxLength={1000}
                editable={!success}
              />
            </View>
            <View style={styles.inputMeta}>
              {errors.description ? (
                <Text style={styles.errorText}>{errors.description}</Text>
              ) : (
                <View />
              )}
              <Text style={styles.charCount}>{description.length}/1000</Text>
            </View>
          </View>

          <PrimaryButton
            title={success ? 'Paylaşıldı ✓' : 'Hikayeyi Yayınla'}
            onPress={handleSubmit}
            style={styles.submitBtn}
            loading={success}
          />
          <PrimaryButton
            title="Formu Temizle"
            onPress={handleClear}
            variant="outline"
          />
        </View>

        <View style={styles.bottomPad} />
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
  heroIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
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
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 20,
  },

  /* Inline success banner */
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderLeftWidth: 4,
    borderLeftColor: Colors.success,
  },
  successTextGroup: { flex: 1 },
  successTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 2,
  },
  successSub: {
    fontSize: 13,
    color: '#388E3C',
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
  fieldGroup: { marginBottom: 18 },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  inputWrapper: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    height: 50,
    justifyContent: 'center',
  },
  textareaWrapper: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 140,
  },
  inputError: { borderColor: Colors.danger },
  input: { fontSize: 15, color: Colors.textPrimary },
  textarea: {
    fontSize: 15,
    color: Colors.textPrimary,
    lineHeight: 22,
    minHeight: 120,
  },
  inputMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  errorText: { fontSize: 12, color: Colors.danger },
  charCount: { fontSize: 12, color: Colors.textMuted },
  submitBtn: { marginBottom: 10 },
  bottomPad: { height: 20 },
});
