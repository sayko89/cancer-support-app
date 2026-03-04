import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors } from '../constants/colors';

export default function PrimaryButton({ title, onPress, loading = false, variant = 'filled', style }) {
  const filled = variant === 'filled';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.82}
      disabled={loading}
      style={[
        styles.button,
        filled ? styles.filled : styles.outline,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={filled ? '#fff' : Colors.primary} />
      ) : (
        <Text style={[styles.label, filled ? styles.labelFilled : styles.labelOutline]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filled: {
    backgroundColor: Colors.primary,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  labelFilled: {
    color: '#FFFFFF',
  },
  labelOutline: {
    color: Colors.primary,
  },
});
