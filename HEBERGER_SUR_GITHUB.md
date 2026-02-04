# Héberger votre portfolio sur GitHub

Ce guide décrit comment pousser votre projet sur GitHub (versioning) et, si vous le souhaitez, le déployer en ligne.

---

## Prérequis

- Un compte [GitHub](https://github.com)
- Git installé sur votre machine ([télécharger Git](https://git-scm.com/downloads))

---

## Partie 1 : Mettre le projet sur GitHub

### Étape 1 — Créer un dépôt sur GitHub

1. Connectez-vous sur [github.com](https://github.com).
2. Cliquez sur **+** (en haut à droite) → **New repository**.
3. Renseignez :
   - **Repository name** : par ex. `portfolio` ou `erjotcine-portfolio`.
   - **Description** (optionnel) : ex. "Portfolio développeur full-stack".
   - **Visibility** : **Public** (pour hébergement gratuit) ou **Private**.
   - Ne cochez **pas** "Add a README" ni ".gitignore" (le projet en a déjà).
4. Cliquez sur **Create repository**.

---

### Étape 2 — Initialiser Git dans le projet (si ce n’est pas déjà fait)

Ouvrez un terminal dans le dossier du projet :

```bash
cd "c:\Users\ING ERJOT\Documents\ERJOTIMPORT\portfolio\erjotcineportfolio"
```

Vérifier si Git est déjà initialisé :

```bash
git status
```

- Si vous voyez "not a git repository" → initialiser :

```bash
git init
```

- Si vous voyez la liste des fichiers → Git est déjà initialisé, passez à l’étape 3.

---

### Étape 3 — Ajouter les fichiers et faire le premier commit

```bash
# Voir les fichiers modifiés / non suivis
git status

# Tout ajouter (le .gitignore exclut déjà .env, node_modules, etc.)
git add .

# Premier commit
git commit -m "Initial commit - Portfolio React + Vite + Formations"
```

---

### Étape 4 — Branche principale et remote GitHub

Vérifier le nom de la branche :

```bash
git branch
```

Si la branche s’appelle autre chose que `main` et que vous voulez `main` :

```bash
git branch -M main
```

Remplacer `VOTRE_UTILISATEUR` et `NOM_DU_REPO` par vos valeurs GitHub :

```bash
git remote add origin https://github.com/VOTRE_UTILISATEUR/NOM_DU_REPO.git
```

Exemple :

```bash
git remote add origin https://github.com/erjotcine/portfolio.git
```

---

### Étape 5 — Envoyer le code sur GitHub

```bash
git push -u origin main
```

Si GitHub vous demande de vous connecter : utilisez votre compte et, si besoin, un **Personal Access Token** (Settings → Developer settings → Personal access tokens) à la place du mot de passe.

---

## Récapitulatif des commandes (nouveau projet)

```bash
cd "c:\Users\ING ERJOT\Documents\ERJOTIMPORT\portfolio\erjotcineportfolio"
git init
git add .
git commit -m "Initial commit - Portfolio React + Vite + Formations"
git branch -M main
git remote add origin https://github.com/VOTRE_UTILISATEUR/NOM_DU_REPO.git
git push -u origin main
```

---

## Si le dépôt existe déjà (déjà un `git init`)

```bash
git add .
git commit -m "Description de vos changements"
git remote add origin https://github.com/VOTRE_UTILISATEUR/NOM_DU_REPO.git
git push -u origin main
```

Si `origin` existe déjà :

```bash
git remote set-url origin https://github.com/VOTRE_UTILISATEUR/NOM_DU_REPO.git
git push -u origin main
```

---

## Partie 2 : Héberger le site en ligne (déploiement)

GitHub stocke le **code**. Pour que le site soit **visible sur internet**, il faut le déployer. Deux options courantes :

### Option A — Vercel (recommandé pour React + Vite)

1. Allez sur [vercel.com](https://vercel.com) et connectez-vous avec **GitHub**.
2. **Add New** → **Project** → choisir le dépôt `portfolio` (ou le nom de votre repo).
3. Vercel détecte Vite : laissez les réglages par défaut, cliquez sur **Deploy**.
4. Une fois le déploiement terminé, vous obtenez une URL du type :  
   `https://votre-projet.vercel.app`.

**Variables d’environnement (Supabase, Stripe, etc.) :**  
Dans le projet Vercel → **Settings** → **Environment Variables** → ajoutez les mêmes que dans votre `.env.local` (sans commiter `.env` sur GitHub).

---

### Option B — GitHub Pages (gratuit, statique)

1. Dans le dépôt GitHub : **Settings** → **Pages**.
2. **Source** : **GitHub Actions**.
3. Dans le projet, créez le fichier `.github/workflows/deploy.yml` avec un workflow qui build Vite et déploie sur `gh-pages` (ou utilisez une action type "Vite GitHub Pages").
4. Après la première exécution du workflow, le site sera à :  
   `https://VOTRE_UTILISATEUR.github.io/NOM_DU_REPO/`.

Pour un projet Vite, il faut souvent configurer `base` dans `vite.config.ts` (ex. `base: '/NOM_DU_REPO/'`) pour que les chemins soient corrects sur GitHub Pages.

---

## À ne jamais mettre sur GitHub

- Fichiers `.env` et `.env.local` (déjà dans `.gitignore`).
- Clés API, mots de passe, `SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, etc.

Utilisez toujours les **variables d’environnement** du service de déploiement (Vercel, Netlify, etc.) pour les secrets.

---

## Commandes utiles ensuite

| Action              | Commande |
|---------------------|----------|
| Voir le statut      | `git status` |
| Ajouter les fichiers | `git add .` |
| Commiter            | `git commit -m "Votre message"` |
| Envoyer sur GitHub  | `git push` |
| Récupérer les changements | `git pull` |

---

## En cas de problème

- **"remote origin already exists"**  
  `git remote set-url origin https://github.com/VOTRE_UTILISATEUR/NOM_DU_REPO.git`

- **Authentification refusée**  
  Utilisez un [Personal Access Token](https://github.com/settings/tokens) GitHub à la place du mot de passe.

- **Conflits**  
  Faites d’abord `git pull origin main`, corrigez les conflits si demandé, puis `git push`.

Une fois ces étapes faites, votre code est hébergé sur GitHub et vous pouvez, en plus, déployer le site avec Vercel ou GitHub Pages comme ci-dessus.
