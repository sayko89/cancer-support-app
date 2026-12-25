import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import Notice from '../../components/Notice';
import { Colors } from '../../constants/colors';
import { useExperiences } from '../../context/ExperiencesContext';
import { useSession } from '../../context/SessionContext';
import { confirm } from '../../lib/confirm';
import { initials } from '../../lib/session';

function InfoRow({ icon, label, value, border }) {
  return (
    <View style={[styles.infoRow, border && styles.infoRowBorder]}>
      <View style={styles.infoIconWrap}>
        <Ionicons name={icon} size={17} color={Colors.primary} />
      </View>
      <View style={styles.infoText}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useSession();
  const { ownCount } = useExperiences();

  // Çıkış yapılırken ekran bir an kullanıcısız çizilebilir.
  if (!user) return null;

  function handleLogout() {
    confirm({
      title: 'Çıkış yap',
      message: 'Hikayeleriniz bu cihazda kalır, aynı e-postayla girince yeniden görürsünüz.',
      action: 'Çıkış yap',
      onConfirm: () => {
        logout();
        router.replace('/login');
      },
    });
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileHero}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitials}>{initials(user.name)}</Text>
          </View>
        </View>
        <Text style={styles.userName}>{user.name}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.cardSectionTitle}>Hesap bilgileri</Text>
        <InfoRow icon="mail-outline" label="E-posta" value={user.email} />
        <InfoRow icon="create-outline" label="Yazdığınız hikaye" value={String(ownCount)} border />
        <InfoRow icon="phone-portrait-outline" label="Verileriniz" value="Yalnızca bu cihazda" border />
      </View>

      <Notice>
        Bu uygulama bilgilendirme amaçlı bir öğrenci projesidir. Tanı ya da tedavi önermez. Tıbbi kararlar için
        doktorunuza danışın, acil durumda 112’yi arayın.
      </Notice>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn} activeOpacity={0.85} accessibilityRole="button">
        <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />
        <Text style={styles.logoutText}>Çıkış yap</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Kanser Destek · v{Constants.expoConfig?.version}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 40 },

  profileHero: {
    backgroundColor: Colors.primary,
    paddingTop: 36,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    marginBottom: 18,
  },
  avatarRing: {
    width: 92,
    height: 92,
    borderRadius: 46,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitials: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  userName: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 3,
  },
  /* Hesap bilgileri */
  infoCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },
  infoRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  infoIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  infoText: { flex: 1 },
  infoLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '600',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '600',
  },

  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 14,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: Colors.danger,
    gap: 10,
    shadowColor: Colors.danger,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },

  version: {
    textAlign: 'center',
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
});
