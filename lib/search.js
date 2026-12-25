// "Isparta" / "ısparta" ve "ağrı" / "agri" aynı sonucu versin diye
// Türkçe harfler sadeleştirilir.
export function normalize(text) {
  return text
    .replace(/[İIı]/g, 'i')
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a');
}

function topicText(info) {
  const body = info.sections
    .map((s) => [s.heading, s.text, ...(s.items ?? [])].filter(Boolean).join(' '))
    .join(' ');
  return normalize(`${info.title} ${info.shortDescription} ${body}`);
}

// Sorgudaki bütün kelimeleri içeren konuları döndürür.
export function searchInfos(infos, query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return infos;
  return infos.filter((info) => {
    const text = topicText(info);
    return words.every((w) => text.includes(w));
  });
}
