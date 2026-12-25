import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

// Etiket, giriş alanı ve hata mesajı. `secure` verilirse göster/gizle düğmesi çıkar,
// `multiline` ve `maxLength` birlikte verilirse karakter sayacı görünür.
export default function TextField({ label, icon, error, secure = false, multiline = false, showCount = false, ...input }) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.wrapper, multiline && styles.wrapperMultiline, focused && styles.wrapperFocused, error && styles.wrapperError]}>
        {icon && <Ionicons name={icon} size={18} color={Colors.textMuted} style={styles.icon} />}
        <TextInput
          style={[styles.input, multiline && styles.inputMultiline]}
          placeholderTextColor={Colors.textMuted}
          accessibilityLabel={label}
          secureTextEntry={secure && hidden}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...input}
        />
        {secure && (
          <TouchableOpacity
            onPress={() => setHidden((v) => !v)}
            style={styles.eye}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Şifreyi göster' : 'Şifreyi gizle'}
          >
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {(error || showCount) && (
        <View style={styles.meta}>
          <Text style={styles.error} accessibilityLiveRegion="polite">
            {error ?? ''}
          </Text>
          {showCount && (
            <Text style={styles.count}>
              {input.value.length}/{input.maxLength}
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: 18 },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    minHeight: 50,
  },
  wrapperMultiline: { alignItems: 'flex-start', paddingVertical: 12 },
  wrapperFocused: { borderColor: Colors.primary },
  wrapperError: { borderColor: Colors.danger },
  icon: { marginRight: 10 },
  input: { flex: 1, minWidth: 0, fontSize: 15, color: Colors.textPrimary, paddingVertical: 12, outlineStyle: 'none' },
  inputMultiline: { lineHeight: 22, minHeight: 130, paddingVertical: 0 },
  eye: { padding: 4 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5, gap: 12 },
  error: { flex: 1, fontSize: 12, color: Colors.danger },
  count: { fontSize: 12, color: Colors.textMuted },
});
