import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';

// Static mock user — no auth required
const MOCK_USER = {
  name: 'Ayşe Yılmaz',
  username: '@ayseyilmaz',
  email: 'ayse.yilmaz@example.com',
  phone: '+90 532 000 00 00',
  role: 'Hasta & Bakıcı',
  joinDate: 'Ocak 2025',
};

const MENU_ITEMS = [
  { id: '1', icon: 'person-outline', label: 'Profili Düzenle' },
  { id: '2', icon: 'notifications-outline', label: 'Bildirimler' },
  { id: '3', icon: 'lock-closed-outline', label: 'Gizlilik Ayarları' },
  { id: '4', icon: 'help-circle-outline', label: 'Yardım & Destek' },
  { id: '5', icon: 'information-circle-outline', label: 'Uygulama Hakkında' },
];

const DISCLAIMER_TEXT =
  'Bu uygulama yalnızca bilgilendirme ve duygusal destek amaçlıdır. Tıbbi tavsiye, tanı veya tedavi sunmamaktadır. Tıbbi kararlar için mutlaka bir sağlık uzmanına danışın.';

export default function ProfileScreen() {
  const router = useRouter();

  function handleLogout() {
    Alert.alert('Çıkış Yap', 'Hesabınızdan çıkmak istediğinize emin misiniz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: () => router.replace('/(auth)/login'),
      },
    ]);
  }

  function handleMenuItem(item) {
    Alert.alert(item.label, 'Bu özellik demo sürümünde kullanılamamaktadır.');
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Avatar & name hero ── */}
      <View style={styles.profileHero}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarInitials}>
              {MOCK_USER.name.split(' ').map((n) => n[0]).join('')}
            </Text>
          </View>
        </View>
        <Text style={styles.userName}>{MOCK_USER.name}</Text>
        <Text style={styles.userHandle}>{MOCK_USER.username}</Text>
        <View style={styles.roleBadge}>
          <Ionicons name="heart" size={12} color={Colors.primary} />
          <Text style={styles.roleText}>{MOCK_USER.role}</Text>
        </View>
      </View>

      {/* ── User detail info card ── */}
      <View style={styles.infoCard}>
        <Text style={styles.cardSectionTitle}>Hesap Bilgileri</Text>

        <View style={styles.infoRow}>
          <View style={styles.infoIconWrap}>
            <Ionicons name="mail-outline" size={17} color={Colors.primary} />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>E-posta</Text>
            <Text style={styles.infoValue}>{MOCK_USER.email}</Text>
          </View>
        </View>

        <View style={[styles.infoRow, styles.infoRowBorder]}>
          <View style={styles.infoIconWrap}>
            <Ionicons name="call-outline" size={17} color={Colors.primary} />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Telefon</Text>
            <Text style={styles.infoValue}>{MOCK_USER.phone}</Text>
          </View>
        </View>

        <View style={[styles.infoRow, styles.infoRowBorder]}>
          <View style={styles.infoIconWrap}>
            <Ionicons name="calendar-outline" size={17} color={Colors.primary} />
          </View>
          <View style={styles.infoText}>
            <Text style={styles.infoLabel}>Katılım Tarihi</Text>
            <Text style={styles.infoValue}>{MOCK_USER.joinDate}</Text>
          </View>
        </View>
      </View>

      {/* ── Stats strip ── */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Okunan Konu</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Paylaşılan Hikaye</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>2025</Text>
          <Text style={styles.statLabel}>Üye Yılı</Text>
        </View>
      </View>

      {/* ── Menu ── */}
      <View style={styles.menuCard}>
        <Text style={styles.menuTitle}>Ayarlar</Text>
        {MENU_ITEMS.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.menuRow, index < MENU_ITEMS.length - 1 && styles.menuRowBorder]}
            onPress={() => handleMenuItem(item)}
            activeOpacity={0.7}
          >
            <View style={styles.menuIconWrap}>
              <Ionicons name={item.icon} size={18} color={Colors.primary} />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* ── Disclaimer ── */}
      <View style={styles.disclaimerBox}>
        <Ionicons name="alert-circle-outline" size={18} color="#7A6400" style={styles.disclaimerIcon} />
        <Text style={styles.disclaimerText}>{DISCLAIMER_TEXT}</Text>
      </View>

      {/* ── Prominent logout button ── */}
      <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn} activeOpacity={0.85}>
        <Ionicons name="log-out-outline" size={22} color="#FFFFFF" />
        <Text style={styles.logoutText}>Çıkış Yap</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Kanser Destek Uygulaması · v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { paddingBottom: 40 },

  /* Hero */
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
  userHandle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 12,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6,
  },
  roleText: { fontSize: 12, fontWeight: '600', color: Colors.primary },

  /* User detail info card */
  infoCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#1a5e56',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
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
    fontSize: 11,
    color: Colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '600',
  },

  /* Stats */
  statsCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 20,
    paddingVertical: 16,
    paddingHorizontal: 10,
    marginBottom: 14,
    alignItems: 'center',
    shadowColor: '#1a5e56',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 3,
    textAlign: 'center',
  },
  statDivider: { width: 1, height: 36, backgroundColor: Colors.border },

  /* Menu */
  menuCard: {
    backgroundColor: Colors.surface,
    marginHorizontal: 16,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#1a5e56',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    color: Colors.textPrimary,
    fontWeight: '500',
  },

  /* Disclaimer */
  disclaimerBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF8E1',
    marginHorizontal: 16,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    alignItems: 'flex-start',
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  disclaimerIcon: { marginRight: 10, marginTop: 1 },
  disclaimerText: { flex: 1, fontSize: 12, color: '#7A6400', lineHeight: 18 },

  /* Logout — solid filled for prominence */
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
