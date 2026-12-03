import { DEFAULT_SETTINGS } from '../../shared/defaults.js';
import { formatRM } from '../../shared/pricing.js';

/** Nombor WhatsApp bayaran: tetapan admin, atau nombor lalai Cipta Digital. */
export const paymentWhatsapp = (contact) => contact?.whatsapp || DEFAULT_SETTINGS.contact.whatsapp;

/** Paparan mesra, cth. 601158236782 → +60 11-5823 6782 */
export function formatWhatsapp(number) {
  const n = String(number || '').replace(/\D/g, '');
  const m = n.match(/^60(1\d)(\d{3,4})(\d{4})$/);
  return m ? `+60 ${m[1]}-${m[2]} ${m[3]}` : `+${n}`;
}

/** Bina pautan wa.me (nombor format 60XXXXXXXXX) dengan mesej pilihan. */
export function whatsappLink(number, text) {
  const n = String(number || '').replace(/\D/g, '');
  if (!n) return '';
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/** Mesej pesanan lengkap untuk dihantar ke WhatsApp bayaran. */
export function orderMessage({ ref, items, total, name, email, phone }) {
  return [
    'Salam Cipta Digital 👋',
    'Saya ingin membuat bayaran untuk pesanan berikut:',
    '',
    ref ? `No. Rujukan: *${ref}*` : null,
    ...items.map((i) => `• ${i.name} — ${formatRM(i.price)}`),
    `*Jumlah: ${formatRM(total)}*`,
    '',
    `Nama: ${name}`,
    `E-mel: ${email}`,
    `Telefon: ${phone}`,
    '',
    'Mohon maklumkan cara pembayaran. Terima kasih!'
  ]
    .filter((l) => l !== null)
    .join('\n');
}
