import { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// useState gibi çalışır, değeri cihazda da saklar. `ready` false iken kayıt henüz okunmamıştır.
export function usePersistentState(key, initialValue, isValid) {
  const [value, setValue] = useState(initialValue);
  const [ready, setReady] = useState(false);
  const latest = useRef(initialValue);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(key)
      .then((raw) => {
        if (!active || raw === null) return;
        const stored = JSON.parse(raw);
        if (!isValid(stored)) return;
        latest.current = stored;
        setValue(stored);
      })
      .catch(() => {
        // Kayıt bozuksa uygulama başlangıç değeriyle açılır.
      })
      .finally(() => active && setReady(true));
    return () => {
      active = false;
    };
    // Anahtar ve doğrulama uygulama boyunca sabit.
  }, []);

  const update = useCallback(
    (updater) => {
      const next = updater(latest.current);
      latest.current = next;
      setValue(next);
      AsyncStorage.setItem(key, JSON.stringify(next)).catch(() => {
        console.warn(`"${key}" cihaza kaydedilemedi.`);
      });
    },
    [key]
  );

  return [value, update, ready];
}
