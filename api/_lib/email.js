/** Penghantaran e-mel akses melalui Resend (https://resend.com). Opsyenal. */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export async function sendAccessEmail({ order, links, statusUrl, contact }) {
  if (!emailConfigured()) return { sent: false, reason: 'EMAIL_NOT_CONFIGURED' };

  const rows = links
    .map((l) =>
      l.url
        ? `<tr><td style="padding:10px 0;border-bottom:1px solid #eee"><strong>${esc(l.name)}</strong>${l.bonus ? ' <span style="color:#b45309">(BONUS PERCUMA)</span>' : ''}<br><a href="${esc(l.url)}" style="color:#2878FF">${esc(l.url)}</a></td></tr>`
        : `<tr><td style="padding:10px 0;border-bottom:1px solid #eee"><strong>${esc(l.name)}</strong><br><span style="color:#888">Pautan sedang disediakan — pasukan kami akan menghubungi anda.</span></td></tr>`
    )
    .join('');

  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;background:#F4F0FF;padding:24px;color:#1B1338">
  <div style="max-width:560px;margin:auto;background:#fff;border-radius:16px;padding:28px">
    <h2 style="color:#5425B8;margin-top:0">Terima kasih, ${esc(order.customer_name)}!</h2>
    <p>Pembayaran bagi pesanan <strong>${esc(order.ref)}</strong> (RM${Number(order.total).toFixed(2)}) telah disahkan.</p>
    <p>Berikut ialah pautan akses game anda:</p>
    <table style="width:100%;border-collapse:collapse">${rows}</table>
    <p style="margin-top:20px">Anda juga boleh melihat pautan ini pada bila-bila masa di:<br><a href="${esc(statusUrl)}" style="color:#2878FF">${esc(statusUrl)}</a></p>
    ${contact?.whatsapp ? `<p>Perlukan bantuan? WhatsApp kami: <a href="https://wa.me/${esc(contact.whatsapp)}">+${esc(contact.whatsapp)}</a></p>` : ''}
    <p style="color:#888;font-size:12px;margin-top:24px">Cipta Digital — Teknologi Kreatif, Pembelajaran Lebih Interaktif.</p>
  </div></body></html>`;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: [order.email],
      subject: `Akses Game Anda — Pesanan ${order.ref} | Cipta Digital`,
      html
    })
  });
  if (!res.ok) {
    const t = await res.text();
    return { sent: false, reason: `Resend ${res.status}: ${t.slice(0, 200)}` };
  }
  return { sent: true };
}
