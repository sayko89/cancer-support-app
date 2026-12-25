import { useState } from 'react';
import { useRouter } from 'expo-router';
import AuthScreen from '../../components/AuthScreen';
import PrimaryButton from '../../components/PrimaryButton';
import TextField from '../../components/TextField';
import { useSession } from '../../context/SessionContext';
import { MIN_PASSWORD, validateRegister } from '../../lib/validation';

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useSession();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  function change(field) {
    return (value) => {
      setForm((f) => ({ ...f, [field]: value }));
      setErrors((e) => ({ ...e, [field]: undefined }));
    };
  }

  function handleRegister() {
    const found = validateRegister(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    register({ name: form.name, email: form.email });
    router.replace('/home');
  }

  return (
    <AuthScreen
      icon="person-add"
      title="Hesap oluştur"
      tagline="Adınız ve e-postanız yalnızca bu cihazda saklanır"
      cardTitle="Kayıt"
      cardSubtitle="Demo sürümü: şifre kaydedilmez, gerçek şifrenizi yazmayın."
      switchText="Hesabınız var mı?"
      switchLink="Giriş yapın"
      onSwitch={() => router.replace('/login')}
      footer="Bu uygulama yalnızca bilgi verir. Tıbbi kararlar için doktorunuza danışın."
    >
      <TextField
        label="Ad soyad"
        icon="person-outline"
        placeholder="Adınız ve soyadınız"
        autoCapitalize="words"
        value={form.name}
        onChangeText={change('name')}
        error={errors.name}
      />
      <TextField
        label="E-posta"
        icon="mail-outline"
        placeholder="siz@ornek.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        value={form.email}
        onChangeText={change('email')}
        error={errors.email}
      />
      <TextField
        label="Şifre"
        icon="lock-closed-outline"
        placeholder={`En az ${MIN_PASSWORD} karakter`}
        secure
        autoCapitalize="none"
        value={form.password}
        onChangeText={change('password')}
        onSubmitEditing={handleRegister}
        error={errors.password}
      />
      <PrimaryButton title="Hesap oluştur" onPress={handleRegister} />
    </AuthScreen>
  );
}
