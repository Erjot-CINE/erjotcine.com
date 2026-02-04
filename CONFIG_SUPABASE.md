# ✅ Configuration Supabase

## Ce qui est déjà configuré

- **URL** : `https://ezmfgbmzkckkajplllty.supabase.co`
- **Clé anon (publique)** : configurée dans `.env.local`
- **Client Supabase** : `src/config/supabase.ts` utilise ces variables

Le frontend peut maintenant **lire les formations** depuis votre base Supabase.

---

## Ce qu’il reste à faire

### 1. Clé **service_role** (obligatoire pour les API Stripe)

Elle sert aux API routes Vercel (création de session Stripe, webhooks).

**Où la trouver :**
1. [Supabase Dashboard](https://app.supabase.com) → votre projet
2. **Settings** → **API**
3. Section **Project API keys** → **service_role** (secret) → **Reveal** → copier

**Où la mettre :**
- En local : dans `.env.local` → `SUPABASE_SERVICE_ROLE_KEY=eyJ...`
- En prod : Vercel → **Settings** → **Environment Variables** → `SUPABASE_SERVICE_ROLE_KEY`

⚠️ Ne jamais exposer la `service_role` côté frontend. Elle contourne les RLS.

---

### 2. Créer les tables et les données de test

1. Supabase Dashboard → **SQL Editor**
2. Exécuter le contenu de **`supabase/schema.sql`** (tables + RLS)
3. Puis **`supabase/seed.sql`** (3 formations de test)

Quand vous aurez Stripe, vous remplacerez les `stripe_price_id` dans `seed.sql` par vos vrais Price IDs.

---

### 3. Stripe (plus tard)

Quand vous créerez un compte Stripe :

1. Créer les produits à 29 $ et récupérer les **Price IDs**
2. Les mettre dans `supabase/seed.sql` puis réexécuter le seed (ou mettre à jour les lignes en SQL)
3. Ajouter dans `.env.local` / Vercel :
   - `STRIPE_SECRET_KEY`
   - `STRIPE_WEBHOOK_SECRET`
4. Configurer le webhook Stripe sur l’URL Vercel :  
   `https://votre-projet.vercel.app/api/stripe/webhook`

---

## Clés `sb_secret_` et `sb_publishable_`

Les clés **Secret** et **Public** au format `sb_...` ne sont pas des clés Supabase.  
Supabase utilise des JWT (comme votre clé anon).

Si elles viennent d’un autre service (paiement, etc.), indiquez-moi lequel et on pourra les utiliser au bon endroit.

---

## Tester

```bash
npm run dev
```

Ouvrir la section **Formations**.  
Si les tables et le seed ont été exécutés dans Supabase, les 3 formations devraient s’afficher.  
Le bouton **Acheter** ne fonctionnera qu’après configuration de Stripe et déploiement des API routes sur Vercel.
