import data from './system.json';

export const system = data;
export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const repo = 'https://github.com/HZSYR/KapuyPanel';
export const download = `${repo}/releases/latest`; // halaman Release: ada cara pasang dan file zip-nya
export const number = (n: number) => n.toLocaleString('en-US');
export const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://kapuypanel.vercel.app';
