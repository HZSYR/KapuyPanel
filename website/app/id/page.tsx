import type { Metadata } from 'next';
import Drips from '@/components/Drips';
import Faq from '@/components/Faq';
import { Fx, Title } from '@/components/Fx';
import { Sparks } from '@/components/Glow';
import Mascot from '@/components/Mascot';
import Molten from '@/components/Molten';
import Steps from '@/components/Steps';
import { base, download, repo, system } from '@/lib/system';

const title = 'KapuyPanel: kelola cPanel pakai AI (Claude, Codex, Antigravity)';
const description = 'Aplikasi Windows gratis untuk mengelola hosting cPanel pakai AI dengan bahasa sehari-hari: file, email, DNS, database, SSL. Tidak ada yang berubah sebelum kamu klik Izinkan.';
export const metadata: Metadata = {
  title, description,
  keywords: ['kelola cPanel pakai AI', 'cPanel Claude', 'cPanel MCP server', 'aplikasi hosting AI', 'cPanel bahasa Indonesia'],
  alternates: { canonical: '/id/', languages: { en: '/', id: '/id/' } },
  openGraph: { title, description, url: '/id/', siteName: 'KapuyPanel', locale: 'id_ID', type: 'website', images: [{ url: `${base}/og.png`, width: 1200, height: 630, alt: 'KapuyPanel' }] },
};
const steps = [
  ['Unduh dan buka', 'Ekstrak zip-nya, lalu buka KapuyPanel.exe. Simpan kedua file di folder yang sama.'],
  ['Login ke cPanel', 'Pakai username dan password cPanel seperti di browser. API token juga bisa.'],
  ['Sambungkan AI', 'Klik tombol sambungkan semua AI, buka ulang editor kamu, lalu minta sesuatu.'],
];
const faq = [
  ['Apa itu KapuyPanel?', 'Aplikasi Windows yang menyambungkan Claude, Codex dan Antigravity ke cPanel kamu lewat MCP server. Kamu cukup minta dengan kalimat biasa, misalnya “cek kenapa website saya error 500”.'],
  ['Apakah AI bisa mengubah hosting tanpa izin?', 'Tidak. Membaca data langsung jalan, tetapi setiap perubahan membuka jendela di layar kamu dan menunggu klik. Kamu juga bisa mengizinkan pengeditan selama 15 menit.'],
  ['Bisa untuk shared hosting?', 'Bisa, asalkan kamu punya login cPanel. Fitur yang jalan tergantung paket hosting kamu.'],
  ['Apakah gratis?', 'Ya, gratis diunduh dan dipakai. AI-nya memakai akun kamu sendiri.'],
  ['Apa saja yang dibutuhkan?', 'Windows 10 atau 11 dan akun cPanel. Tidak perlu memasang apa pun lagi.'],
];

export default function Beranda() {
  return (
    <Sparks>
      <div lang="id">
        <nav className="bar" aria-label="Utama">
          <a className="brand" href="#top">KapuyPanel</a><a href="#mulai">Cara pakai</a><a href="#tanya">Tanya jawab</a><a href={`${base}/`} hrefLang="en" lang="en">English</a><a className="get" href={download}>Unduh</a>
        </nav>
        <header className="hero" id="top">
          <Molten />
          <div className="hero-in">
            <div className="hero-copy">
              <h1>{'Suruh hosting kamu kerja.'.split(' ').map((w, i) => <span key={w} style={{ animationDelay: `${.08 + i * .07}s` }}>{w} </span>)}</h1>
              <p>Kelola cPanel pakai Claude, Codex atau Antigravity. Minta dengan bahasa sehari-hari, lihat apa yang akan berubah, lalu klik Izinkan.</p>
              <div className="cta"><a className="btn dark" href={download}>Unduh untuk Windows</a><a className="btn line" href={repo}>Lihat di GitHub</a></div>
              <p className="small">Gratis. Versi {system.version}. Aplikasinya berbahasa Indonesia, Inggris dan Mandarin.</p>
            </div>
            <div className="stage"><Mascot alt="Maskot KapuyPanel, bola lendir emas yang menyeringai" /></div>
          </div>
          <Drips />
        </header>
        <Fx />
        <main id="main">
          <section className="ground cocoa">
            <div className="wrap">
              <Title>Semua urusan cPanel, tinggal bilang</Title>
              <p className="lead rise">Upload website, buat email dan database, atur DNS dan cron, perpanjang SSL, sampai mencari penyebab error. Ada {system.functions.total} fungsi cPanel yang bisa dicari AI kamu.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="shot rise" src={`${base}/shots/health.webp`} width={1080} height={720} loading="lazy" alt="Halaman cek kesehatan KapuyPanel dengan data contoh" />
            </div>
            <Drips from="#2E1D10" to="#1C1007" shineColor="#8A5712" />
          </section>
          <section className="ground gold" id="mulai">
            <div className="wrap"><Title>Tiga langkah, langsung jalan</Title><Steps steps={steps} /></div>
            <Drips />
          </section>
          <section className="ground cocoa" id="tanya">
            <div className="wrap"><Title>Tanya jawab</Title><Faq items={faq} lang="id" /></div>
          </section>
        </main>
        <footer className="end"><div className="wrap legal"><p>KapuyPanel adalah proyek independen dan tidak berafiliasi dengan cPanel, L.L.C.</p><p>Animasi dari <a href="https://reactbits.dev">React Bits</a>. <a href={repo}>GitHub</a></p></div></footer>
      </div>
    </Sparks>
  );
}
