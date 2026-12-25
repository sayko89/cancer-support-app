export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

// Sunucu olmadığı için kimlik doğrulaması yapılmaz; şifre hiçbir yere yazılmaz.
export function signIn(state, email) {
  const address = normalizeEmail(email);
  const known = state.accounts[address];
  const user = known ?? { name: address.split('@')[0], email: address };
  return { accounts: { ...state.accounts, [address]: user }, current: address };
}

export function signUp(state, { name, email }) {
  const address = normalizeEmail(email);
  const user = { name: name.trim(), email: address };
  return { accounts: { ...state.accounts, [address]: user }, current: address };
}

export function signOut(state) {
  return { ...state, current: null };
}

export function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].replace('i', 'İ').toUpperCase())
    .join('');
}
