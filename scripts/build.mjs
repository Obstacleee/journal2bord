/**
 * Prépare le dossier _site/ à publier (utilisé par GitHub Actions).
 *  - copie les fichiers du site
 *  - génère config.js à partir des variables SUPABASE_URL / SUPABASE_ANON_KEY
 *  - n'inclut media/ et data/ que s'ils existent encore (mode sans Supabase)
 */
import { cp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, '_site');
const FILES = ['index.html', 'admin.html', 'style.css', 'admin.css', 'script.js', 'admin.js', 'sw.js', 'manifest.webmanifest', 'icon-512.png', 'config.js'];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const file of FILES) await cp(path.join(root, file), path.join(out, file));
await cp(path.join(root, 'data'), path.join(out, 'data'), { recursive: true });

const url = process.env.SUPABASE_URL || '';
const key = process.env.SUPABASE_ANON_KEY || '';
if (url && key) {
  await writeFile(path.join(out, 'config.js'), `window.JOURNAL2BORD_CONFIG = ${JSON.stringify({ supabaseUrl: url, supabaseAnonKey: key, storageBucket: 'memories' }, null, 2)};\n`);
  console.log('✅ config.js généré avec Supabase');
} else {
  console.warn('⚠️  SUPABASE_URL / SUPABASE_ANON_KEY absents : le site utilisera data/seed.json');
}

if (existsSync(path.join(root, 'media'))) {
  await cp(path.join(root, 'media'), path.join(out, 'media'), { recursive: true });
  console.log('ℹ️  Dossier media/ inclus (supprime-le une fois l\'import Supabase terminé)');
}

// Version du service worker = date du build, pour forcer la mise à jour sur les téléphones
const swPath = path.join(out, 'sw.js');
const sw = await readFile(swPath, 'utf8');
await writeFile(swPath, `// build ${new Date().toISOString()}\n${sw}`);
console.log('✅ Site prêt dans _site/');
