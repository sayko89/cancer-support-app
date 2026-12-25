const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MIN_PASSWORD = 6;
export const TITLE_MIN = 5;
export const TITLE_MAX = 80;
export const DESCRIPTION_MIN = 20;
export const DESCRIPTION_MAX = 1000;

function emailError(email) {
  if (!email.trim()) return 'E-posta adresinizi yazın.';
  if (!EMAIL.test(email.trim())) return 'Geçerli bir e-posta adresi yazın.';
  return null;
}

// Yalnızca hatalı alanları içeren bir nesne döndürür; boş nesne "geçerli" demektir.
function onlyErrors(fields) {
  return Object.fromEntries(Object.entries(fields).filter(([, message]) => message));
}

export function validateLogin({ email, password }) {
  return onlyErrors({
    email: emailError(email),
    password: password.trim() ? null : 'Şifrenizi yazın.',
  });
}

export function validateRegister({ name, email, password }) {
  let passwordError = null;
  if (!password.trim()) passwordError = 'Bir şifre yazın.';
  else if (password.length < MIN_PASSWORD)
    passwordError = `Şifre en az ${MIN_PASSWORD} karakter olmalı.`;

  return onlyErrors({
    name: name.trim() ? null : 'Adınızı yazın.',
    email: emailError(email),
    password: passwordError,
  });
}

export function validateExperience({ title, description, category }) {
  const t = title.trim();
  const d = description.trim();
  let titleError = null;
  if (!t) titleError = 'Bir başlık yazın.';
  else if (t.length < TITLE_MIN) titleError = `Başlık en az ${TITLE_MIN} karakter olmalı.`;
  let descriptionError = null;
  if (!d) descriptionError = 'Deneyiminizi yazın.';
  else if (d.length < DESCRIPTION_MIN)
    descriptionError = `En az ${DESCRIPTION_MIN} karakter yazın.`;

  return onlyErrors({
    title: titleError,
    description: descriptionError,
    category: category ? null : 'Size uyan seçeneği işaretleyin.',
  });
}
