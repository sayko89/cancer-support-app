import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

export default function Notice({ children, urgent = false, style }) {
  return (
    <View style={[styles.box, urgent && styles.boxUrgent, style]}>
      <Ionicons
        name={urgent ? 'warning-outline' : 'information-circle-outline'}
        size={18}
        color={urgent ? Colors.danger : Colors.warningText}
      />
      <Text style={[styles.text, urgent && styles.textUrgent]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.warningBg,
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 14,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: Colors.accent,
  },
  boxUrgent: { backgroundColor: Colors.surface, borderLeftColor: Colors.danger },
  text: { flex: 1, fontSize: 13, color: Colors.warningText, lineHeight: 19 },
  textUrgent: { fontSize: 14, color: Colors.textPrimary, lineHeight: 21 },
});
