# ➕ Ajouter une nouvelle formation

Processus pour ajouter une formation **directement dans Supabase** (sans toucher au code).

---

## Méthode rapide (recommandée)

### 1. Ouvrir le modèle SQL

Ouvrez le fichier **`supabase/ajouter_formation_template.sql`** dans le projet.

### 2. Remplir les champs

Remplacez les valeurs entre `« ... »` par vos contenus :

| Champ | Obligatoire | Exemple |
|-------|-------------|---------|
| **title** | ✅ | Titre par défaut (français) |
| **title_fr** | ✅ | Même titre en français |
| **title_en** | ✅ | Titre en anglais |
| **title_ht** | ✅ | Titre en créole |
| **description** | ✅ | Description courte (FR) |
| **description_fr** | ✅ | Idem |
| **description_en** | ✅ | Description EN |
| **description_ht** | ✅ | Description créole |
| **price** | ✅ | Prix en USD (ex: 29.00) |
| **stripe_price_id** | ✅ | ID Stripe (ex: price_xxx) ou placeholder |
| **level** | ✅ | `débutant` OU `intermédiaire` OU `avancé` |
| **duration** | ✅ | Ex: "8 heures" |
| **duration_fr** | ✅ | Idem |
| **duration_en** | ✅ | Ex: "8 hours" |
| **duration_ht** | ✅ | Ex: "8 èdtan" |
| **image_url** | Optionnel | URL d’une image (Unsplash, etc.) |

### 3. Exécuter dans Supabase

1. Allez sur [Supabase Dashboard](https://app.supabase.com) → votre projet.
2. **SQL Editor** → **New query**.
3. Collez le contenu du fichier (déjà rempli).
4. Cliquez sur **Run**.

La nouvelle formation apparaît dans la section **Formations** du site après rechargement.

---

## Si vous utilisez Stripe

1. **Stripe Dashboard** → [Products](https://dashboard.stripe.com/products) → **Add product**.
2. Nom du produit = titre de la formation.
3. Créez un **prix** (one-time, montant en USD).
4. Copiez le **Price ID** (commence par `price_`).
5. Mettez ce Price ID dans le champ **stripe_price_id** de l’INSERT SQL.

Si vous n’avez pas encore Stripe, vous pouvez mettre un placeholder (ex: `price_placeholder_xxx`) et le remplacer plus tard en faisant un **UPDATE** sur la ligne concernée.

---

## Niveaux autorisés

Seuls ces 3 valeurs sont acceptées pour **level** :

- `débutant`
- `intermédiaire`
- `avancé`

Ils sont déjà traduits dans l’app (fr / en / ht).

---

## Modifier ou désactiver une formation

- **Modifier** : dans Supabase → **Table Editor** → **formations** → éditer la ligne.
- **Désactiver** (sans supprimer) : mettre **is_active** à `false` pour cette formation.

---

## Résumé en 3 étapes

1. Remplir **`supabase/ajouter_formation_template.sql`**.
2. Coller dans Supabase → **SQL Editor** → **Run**.
3. Recharger le site : la formation est visible.

Aucun changement de code nécessaire.
