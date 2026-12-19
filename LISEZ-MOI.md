# Journal2Bord — Carnet Intime à Deux

Site romantique qui rassemble nos photos et vidéos par destination (**Albanie**, **Majorque**, **Paris**, **Lifestyle**) et par **Années**.

Les photos et vidéos sont stockées dans **Supabase** (base de données + stockage de fichiers). On les ajoute directement depuis le site, sur la page **`admin.html`** (lien « Ajouter des souvenirs » en bas de page) : plus besoin de toucher au code ni au dossier `media/`.
Le site est **déployé automatiquement** sur GitHub Pages à chaque modification de la branche `main`.

```
index.html / script.js     → le site (charge les souvenirs depuis Supabase)
admin.html / admin.js      → espace privé pour ajouter / modifier / supprimer des souvenirs
config.js                  → URL + clé publique Supabase (régénéré automatiquement au déploiement)
supabase/migrations/       → structure de la base (tables, sécurité, bucket de stockage)
scripts/migrate-media.mjs  → import unique des anciennes photos du dossier media/
.github/workflows/         → déploiement automatique + import des médias
data/seed.json             → anciennes données, utilisées seulement si Supabase n'est pas configuré
```

---

## Mise en place (à faire une seule fois)

### 1. Créer le projet Supabase
1. Crée un compte sur [supabase.com](https://supabase.com) puis **New project** (offre gratuite).
2. Note bien le **mot de passe de la base** choisi à la création.
3. Dans **Project Settings → API**, récupère :
   - **Project URL** (ex. `https://abcdxyz.supabase.co`)
   - la clé **anon / public**
   - la clé **service_role** (secrète !)
4. L'**identifiant du projet** (Project ID / Reference) est la partie `abcdxyz` de l'URL.
5. Crée un **jeton d'accès** sur [supabase.com/dashboard/account/tokens](https://supabase.com/dashboard/account/tokens).

### 2. Ajouter les secrets dans GitHub
Dans le dépôt GitHub : **Settings → Secrets and variables → Actions → New repository secret**, crée :

| Nom du secret | Valeur |
|---|---|
| `SUPABASE_URL` | Project URL |
| `SUPABASE_ANON_KEY` | clé anon / public |
| `SUPABASE_SERVICE_ROLE_KEY` | clé service_role (sert uniquement à l'import des anciennes photos) |
| `SUPABASE_PROJECT_ID` | identifiant du projet (`abcdxyz`) |
| `SUPABASE_DB_PASSWORD` | mot de passe de la base |
| `SUPABASE_ACCESS_TOKEN` | jeton d'accès créé à l'étape 1.5 |

### 3. Activer GitHub Pages en mode « GitHub Actions »
**Settings → Pages → Build and deployment → Source : GitHub Actions**.

### 4. Premier déploiement
Pousse (ou fusionne) les modifications sur `main`, ou lance **Actions → Déploiement → Run workflow**.
Le workflow :
1. crée automatiquement les tables `memories`, `site_images`, `admins` et le bucket `memories` dans Supabase ;
2. génère `config.js` avec tes clés ;
3. publie le site sur GitHub Pages.

### 5. Importer les anciennes photos du dossier `media/`
Onglet **Actions → Importer les médias dans Supabase → Run workflow**.
Toutes les photos/vidéos actuelles (avec leurs titres, lieux, années et coups de cœur) sont envoyées dans Supabase. Le script peut être relancé sans risque.

> Variante en local : `npm install` puis
> `SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npm run migrate:media`

Une fois l'import réussi et le site vérifié, **supprime le dossier `media/`** du dépôt : le site n'en a plus besoin.

### 6. Créer vos comptes (vous deux uniquement)
1. Supabase → **Authentication → Sign In / Providers** : désactive **Allow new users to sign up**.
2. **Authentication → Users → Add user → Create new user** : crée un compte (e-mail + mot de passe) pour chacun.
3. **SQL Editor**, exécute (en remplaçant les e-mails) :
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email in ('toi@exemple.fr', 'elle@exemple.fr');
   ```
Seuls les comptes présents dans la table `admins` peuvent ajouter, modifier ou supprimer des souvenirs. Tout le monde peut seulement les voir.

---

## Au quotidien : ajouter des souvenirs
1. Ouvre `https://<ton-site>/admin.html` (lien « Ajouter des souvenirs » en bas du site).
2. Connecte-toi.
3. Choisis une ou plusieurs photos/vidéos, l'album, l'année, le lieu, le titre → **Envoyer**.

Les photos sont automatiquement redimensionnées (2560 px max) pour rester légères. Pour les vidéos, une vignette est générée automatiquement ; la limite est de 50 Mo par vidéo sur l'offre gratuite de Supabase (MP4 conseillé).
Depuis la même page, tu peux aussi changer les photos de l'accueil et les couvertures des albums, modifier un titre/lieu/année, mettre un souvenir en « coup de cœur » ou le supprimer.

Aucun redéploiement n'est nécessaire : les nouveaux souvenirs apparaissent immédiatement sur le site.

## Modifier la structure de la base
Ajoute un nouveau fichier SQL dans `supabase/migrations/` (ex. `20270101000000_ajout_colonne.sql`) et pousse sur `main` : il est appliqué automatiquement au prochain déploiement.

## Tester en local
Remplis `supabaseUrl` et `supabaseAnonKey` dans `config.js` (sans les committer), puis :
```bash
npm run build && npm run serve
```
