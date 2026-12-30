// Membaca data website langsung dari sistem KapuyPanel di folder induk, setiap kali website dibuat.
// Versi, jumlah fungsi, tindakan yang ditanyakan, bahasa, AI, dan catatan perubahan ikut berubah sendiri.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const web = fileURLToPath(new URL('..', import.meta.url)), root = path.join(web, '..');
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8');
const need = (value, what) => { if (!value || value.length === 0) throw new Error(`Data website tidak ditemukan: ${what}. Sesuaikan website/scripts/sync.mjs.`); return value; };

// Di repo publik hanya ada website (tanpa source sistem). Pakai data yang sudah ikut ter-commit.
if (!fs.existsSync(path.join(root, 'src', 'server.js'))) {
  console.log('Source sistem tidak ada di sini; website memakai data yang sudah tersimpan (lib/system.json).');
  process.exit(0);
}

const catalog = JSON.parse(read('data', 'api-index.json'));
const count = (kind) => catalog.filter((f) => f.kind === kind).length;

// Teks bahasa Inggris dari aplikasi: X(kunci, "id", "en", "zh")
const i18n = read('app', 'src', 'i18n.h'), text = {};
for (const m of i18n.matchAll(/^X\((\w+), ("(?:[^"\\]|\\.)*"), ("(?:[^"\\]|\\.)*"), /gm)) text[m[1]] = JSON.parse(m[3]);
const actions = Object.fromEntries([...read('app', 'src', 'confirm.cpp').matchAll(/\{ "(\w+)", S_(c_\w+), Icon::\w+, (true|false) \}/g)].map((m) => [m[1], { label: need(text[m[2]], m[2]), danger: m[3] === 'true' }]));

const tools = [...read('src', 'server.js').matchAll(/^\s*tool\('(\w+)'/gm)].map((m) => m[1]);
const { AI, WAIT, TRUST } = await import('../../src/approve.js');

const changelog = read('CHANGELOG.md').replace(/\r/g, '').split(/^## /m).slice(1).map((part) => {
  const [head, ...lines] = part.trim().split('\n');
  const [version, date] = head.split(' - ');
  return { version, date, title: lines.find((l) => l.startsWith('### '))?.slice(4) || '', points: lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2)) };
});
const { version } = JSON.parse(read('package.json'));
if (need(changelog, 'CHANGELOG.md')[0].version !== version) console.warn(`PERINGATAN: package.json versi ${version}, tetapi catatan terbaru di CHANGELOG.md ${changelog[0].version}.`);

// Hanya teks jendela persetujuan yang dipakai halaman. Teks lain dari aplikasi tidak boleh ikut ke website publik.
const shown = Object.fromEntries(['c_title', 'c_to', 'c_over', 'c_fresh', 'c_detail', 'c_undo_backup', 'c_undo_trash', 'c_undo_none', 'c_left', 'c_deny', 'c_trust', 'c_allow'].map((k) => [k, need(text[k], k)]));

const system = {
  version, changelog, text: shown, actions: need(actions, 'daftar tindakan'), tools: need(tools, 'daftar tool').length,
  ai: need(AI, 'daftar AI').map((a) => a[1]), languages: (i18n.match(/enum Lang \{([^}]*)\}/)?.[1].match(/LANG_(?!COUNT)\w+/g) || []).length, wait: WAIT, trust: TRUST / 60000,
  functions: { total: catalog.length, read: count('read'), write: count('write'), secret: count('secret'), blocked: count('blocked') },
};
fs.mkdirSync(path.join(web, 'lib'), { recursive: true });
fs.writeFileSync(path.join(web, 'lib', 'system.json'), JSON.stringify(system));
fs.writeFileSync(path.join(web, 'public', 'functions.json'), JSON.stringify(catalog.map((f) => [f.fn, f.title, f.kind, f.group === 'Fitur lama (API 2)' ? 'API 2' : f.group])));

const logo = path.join(root, 'logo.png');
await sharp(logo).resize(960).webp({ quality: 86 }).toFile(path.join(web, 'public', 'logo.webp'));
await sharp(logo).resize(64).png().toFile(path.join(web, 'app', 'icon.png'));
const mascot = await sharp(logo).resize(520).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#DDA032' } }).composite([
  { input: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect y="470" width="1200" height="160" fill="#2E1D10"/><path d="M80 440h60v110a30 30 0 0 1-60 0zM210 440h36v60a18 18 0 0 1-36 0zM560 440h44v90a22 22 0 0 1-44 0zM1080 440h52v120a26 26 0 0 1-52 0z" fill="#DDA032"/></svg>') },
  { input: mascot, left: 340, top: 55 },
]).png().toFile(path.join(web, 'public', 'og.png'));
console.log(`Website memakai KapuyPanel ${version}: ${system.functions.total} fungsi, ${system.tools} tool, ${Object.keys(actions).length} tindakan, ${changelog.length} catatan.`);
