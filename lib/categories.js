export const CATEGORIES = [
  { id: 'patient', label: 'Hasta', bg: '#FFF8E1', text: '#7A4A00' },
  { id: 'caregiver', label: 'Hasta yakını', bg: '#E3F2FD', text: '#1257A0' },
  { id: 'survivor', label: 'Tedavisi biten', bg: '#E8F5E9', text: '#256B29' },
];

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
