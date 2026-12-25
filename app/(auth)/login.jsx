import { useState } from 'react';
import { useRouter } from 'expo-router';
import AuthScreen from '../../components/AuthScreen';
import PrimaryButton from '../../components/PrimaryButton';
import TextField from '../../components/TextField';
import { useSession } from '../../context/SessionContext';
import { validateLogin } from '../../lib/validation';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useSession();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  function change(field) {
    return (value) => {
      setForm((f) => ({ ...f, [field]: value }));
      setErrors((e) => ({ ...e, [field]: undefined }));
    };
  }

  function handleLogin() {
    const found = validateLogin(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    login(form.email);
    router.replace('/home');
  }

  return (
    <AuthScreen
      icon="heart"
      title="Kanser Destek"
      tagline="Hastalar ve yakınları için bilgi ve deneyim paylaşımı"
      cardTitle="Hoş geldiniz"
      cardSubtitle="Demo sürümü: şifre kontrol edilmez ve kaydedilmez, gerçek şifrenizi yazmayın."
      switchText="Hesabınız yok mu?"
      switchLink="Kayıt olun"
      onSwitch={() => router.push('/register')}
      footer="Bu uygulama yalnızca bilgi verir. Tıbbi kararlar için doktorunuza danışın."
    >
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
        placeholder="Şifreniz"
        secure
        autoCapitalize="none"
        value={form.password}
        onChangeText={change('password')}
        onSubmitEditing={handleLogin}
        error={errors.password}
      />
      <PrimaryButton title="Giriş yap" onPress={handleLogin} />
    </AuthScreen>
  );
}
