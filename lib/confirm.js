import { Alert, Platform } from 'react-native';

// react-native-web'de Alert.alert hiçbir şey yapmaz; tarayıcıda window.confirm kullanılır.
export function confirm({ title, message, action, onConfirm }) {
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n\n${message}`)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: 'Vazgeç', style: 'cancel' },
    { text: action, style: 'destructive', onPress: onConfirm },
  ]);
}
