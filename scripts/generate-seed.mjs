// Jana supabase/seed.sql daripada shared/defaults.js
// Guna: npm run seed:sql
import fs from 'node:fs';
import {
  DEFAULT_PRODUCTS,
  DEFAULT_PRODUCT_LINKS,
  DEFAULT_SETTINGS,
  DEFAULT_FAQS,
  DEFAULT_TESTIMONIALS
} from '../shared/defaults.js';

const q = (v) => `'${String(v).replace(/'/g, "''")}'`;
const arr = (a) => `array[${a.map(q).join(', ')}]::text[]`;
const json = (o) => `${q(JSON.stringify(o))}::jsonb`;

let sql = `-- DIJANA OLEH scripts/generate-seed.mjs — data awal Cipta Digital
-- Selamat dijalankan semula: rekod sedia ada TIDAK ditimpa (on conflict do nothing).

`;

for (const p of DEFAULT_PRODUCTS) {
  sql += `insert into public.products (id, kind, name, subtitle, price, levels, description, features, image_url, art, theme, button_text, demo_url, demo_enabled, active, sort_order)
values (${[q(p.id), q(p.kind), q(p.name), q(p.subtitle), p.price, p.levels, q(p.description), arr(p.features), q(p.image_url), q(p.art), q(p.theme), q(p.button_text), q(p.demo_url), p.demo_enabled, p.active, p.sort_order].join(', ')})
on conflict (id) do nothing;\n\n`;
}

for (const [id, url] of Object.entries(DEFAULT_PRODUCT_LINKS)) {
  sql += `insert into public.product_links (product_id, game_url) values (${q(id)}, ${q(url)}) on conflict (product_id) do nothing;\n`;
}
sql += '\n';

for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
  sql += `insert into public.settings (key, value) values (${q(key)}, ${json(value)}) on conflict (key) do nothing;\n`;
}
sql += '\n';

for (const f of DEFAULT_FAQS) {
  sql += `insert into public.faqs (id, question, answer, needs_review, active, sort_order) values (${[q(f.id), q(f.question), q(f.answer), f.needs_review, f.active, f.sort_order].join(', ')}) on conflict (id) do nothing;\n`;
}

sql += '\n';
for (const t of DEFAULT_TESTIMONIALS) {
  sql += `insert into public.testimonials (id, name, role, rating, review, image_url, consent, active, sort_order) values (${[q(t.id), q(t.name), q(t.role), t.rating, q(t.review), q(t.image_url), t.consent, t.active, t.sort_order].join(', ')}) on conflict (id) do nothing;\n`;
}

fs.writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql);
console.log('supabase/seed.sql dijana.');
