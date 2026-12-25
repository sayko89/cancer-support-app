import { View, Text, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

// Giriş ve kayıt ekranlarının ortak iskeleti.
export default function AuthScreen({ icon, title, tagline, cardTitle, cardSubtitle, footer, switchText, switchLink, onSwitch, children }) {
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingTop: insets.top + 36, paddingBottom: insets.bottom + 28 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <Ionicons name={icon} size={36} color="#FFFFFF" />
          </View>
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
          <Text style={styles.tagline}>{tagline}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>{cardTitle}</Text>
          <Text style={styles.cardSubtitle}>{cardSubtitle}</Text>
          {children}
          <TouchableOpacity onPress={onSwitch} style={styles.switchRow} accessibilityRole="link">
            <Text style={styles.switchText}>
              {switchText} <Text style={styles.switchLink}>{switchLink}</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>{footer}</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.primary },
  container: { flexGrow: 1, width: '100%', maxWidth: 480, alignSelf: 'center' },
  header: { alignItems: 'center', paddingBottom: 30, paddingHorizontal: 24 },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: { fontSize: 27, fontWeight: '800', color: '#FFFFFF', marginBottom: 6, textAlign: 'center' },
  tagline: { fontSize: 14, color: '#FFFFFF', textAlign: 'center', lineHeight: 20 },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 28,
    marginHorizontal: 20,
    padding: 26,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  cardSubtitle: { fontSize: 14, color: Colors.textMuted, marginBottom: 22, lineHeight: 20 },
  switchRow: { alignItems: 'center', paddingTop: 20, paddingBottom: 4 },
  switchText: { fontSize: 14, color: Colors.textSecondary },
  switchLink: { fontWeight: '700', color: Colors.primary },
  footer: { fontSize: 12, color: '#FFFFFF', textAlign: 'center', paddingHorizontal: 32, marginTop: 24, lineHeight: 18 },
});
