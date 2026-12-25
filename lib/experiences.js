// Kullanıcının yazdığı hikayeler; örnekler ayrı dosyada durur ve cihaza kaydedilmez.
export function createExperience({ title, description, category, owner }, now = new Date()) {
  return {
    id: `u-${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    title: title.trim(),
    description: description.trim(),
    category,
    owner,
    date: now.toISOString(),
  };
}

// Silme yalnızca hikayeyi yazan hesaba açık.
export function removeExperience(list, id, owner) {
  return list.filter((e) => !(e.id === id && e.owner === owner));
}

export function isExperienceList(value) {
  return (
    Array.isArray(value) &&
    value.every((e) => e && typeof e.id === 'string' && typeof e.title === 'string' && typeof e.description === 'string')
  );
}
