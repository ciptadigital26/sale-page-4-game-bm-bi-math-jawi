// Peta tema produk → kelas Tailwind penuh (supaya tidak dibuang semasa build).
export const THEMES = {
  purple: { gradient: 'from-[#6D35E0] to-[#4A1FA8]', soft: 'bg-purple-100 text-purple-800', ring: 'hover:border-purple-300', accent: 'text-purple-700' },
  blue: { gradient: 'from-[#2878FF] to-[#06B6D4]', soft: 'bg-blue-100 text-blue-800', ring: 'hover:border-blue-300', accent: 'text-blue-700' },
  orange: { gradient: 'from-[#F59E0B] to-[#EA580C]', soft: 'bg-amber-100 text-amber-800', ring: 'hover:border-amber-300', accent: 'text-orange-700' },
  green: { gradient: 'from-[#059669] to-[#14B8A6]', soft: 'bg-emerald-100 text-emerald-800', ring: 'hover:border-emerald-300', accent: 'text-emerald-700' },
  pink: { gradient: 'from-[#EC4899] to-[#A855F7]', soft: 'bg-pink-100 text-pink-800', ring: 'hover:border-pink-300', accent: 'text-pink-700' },
  yellow: { gradient: 'from-[#F59E0B] to-[#FACC15]', soft: 'bg-yellow-100 text-yellow-800', ring: 'hover:border-yellow-300', accent: 'text-yellow-700' }
};
export const theme = (key) => THEMES[key] || THEMES.purple;
export const THEME_OPTIONS = Object.keys(THEMES);
export const ART_OPTIONS = [
  { value: 'bm', label: 'Sekolahku RP (BM)' },
  { value: 'bi', label: 'Gemva English (BI)' },
  { value: 'mt', label: 'Gemva Math (MT)' },
  { value: 'jw', label: 'Lari Jawi' },
  { value: 'manjali', label: 'Haiwan Manjaku' },
  { value: 'generic', label: 'Generik (guna nama produk)' }
];
