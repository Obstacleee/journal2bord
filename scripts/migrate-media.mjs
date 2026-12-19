/**
 * Importe les photos / vidéos du dossier media/ dans Supabase.
 *  - envoie chaque fichier dans le bucket "memories" (même nom, sans le préfixe media/)
 *  - remplit les tables "memories" et "site_images" à partir de data/seed.json
 *
 * Variables d'environnement requises :
 *   SUPABASE_URL               ex. https://xxxx.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY  clé "service_role" (secrète ! ne jamais la mettre dans le site)
 *
 * Usage : npm install && npm run migrate:media
 *         ajoute --force pour réimporter même si la table contient déjà des souvenirs.
 * Le script peut être relancé sans risque : les fichiers déjà envoyés sont ignorés.
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const BUCKET = process.env.SUPABASE_BUCKET || 'memories';
const url = process.env.SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const force = process.argv.includes('--force');

if (!url || !serviceKey) {
  console.error('❌ SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY doivent être définies.');
  process.exit(1);
}

const db = createClient(url, serviceKey, { auth: { persistSession: false } });
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const seed = JSON.parse(await readFile(path.join(root, 'data/seed.json'), 'utf8'));

const CONTENT_TYPES = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.mov': 'video/quicktime' };
const toStoragePath = (p) => (p ? p.replace(/^media\//, '') : p);

async function uploadFile(localPath) {
  const storagePath = toStoragePath(localPath);
  const abs = path.join(root, localPath);
  if (!existsSync(abs)) throw new Error(`Fichier introuvable : ${localPath}`);
  const body = await readFile(abs);
  const { error } = await db.storage.from(BUCKET).upload(storagePath, body, {
    contentType: CONTENT_TYPES[path.extname(abs).toLowerCase()] || 'application/octet-stream',
    cacheControl: '31536000',
    upsert: false
  });
  if (error && !/already exists|Duplicate/i.test(error.message)) throw new Error(`${localPath} : ${error.message}`);
  return error ? 'déjà présent' : 'envoyé';
}

// 1. Fichiers
const files = new Set();
seed.memories.forEach((m) => { files.add(m.media_path); if (m.poster_path) files.add(m.poster_path); });
Object.values(seed.site_images).forEach((p) => files.add(p));

console.log(`📤 Envoi de ${files.size} fichiers vers le bucket "${BUCKET}"…`);
let i = 0;
const queue = [...files];
const failures = [];
async function worker() {
  while (queue.length) {
    const file = queue.shift();
    try {
      const result = await uploadFile(file);
      console.log(`  [${++i}/${files.size}] ${file} — ${result}`);
    } catch (err) {
      i += 1;
      failures.push(err.message);
      console.error(`  [${i}/${files.size}] ❌ ${err.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
if (failures.length) {
  console.error(`\n❌ ${failures.length} fichier(s) en échec, la base n'a pas été remplie. Relance le script.`);
  process.exit(1);
}

// 2. Table memories
const { count, error: countError } = await db.from('memories').select('id', { count: 'exact', head: true });
if (countError) throw countError;
if (count > 0 && !force) {
  console.log(`\nℹ️  La table memories contient déjà ${count} souvenirs : import ignoré (utilise --force pour remplacer).`);
} else {
  if (count > 0) {
    const { error } = await db.from('memories').delete().gte('id', 0);
    if (error) throw error;
  }
  const rows = seed.memories.map((m) => ({ ...m, media_path: toStoragePath(m.media_path), poster_path: toStoragePath(m.poster_path) }));
  const { error } = await db.from('memories').insert(rows);
  if (error) throw error;
  console.log(`\n✅ ${rows.length} souvenirs ajoutés dans la table memories.`);
}

// 3. Images du site
const slots = Object.entries(seed.site_images).map(([slot, p]) => ({ slot, media_path: toStoragePath(p) }));
const { error: slotError } = await db.from('site_images').upsert(slots);
if (slotError) throw slotError;
console.log(`✅ ${slots.length} images du site enregistrées.`);
console.log('\n🎉 Import terminé ! Tu peux maintenant supprimer le dossier media/ du dépôt.');
