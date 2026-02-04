# 📚 Guide d'Installation : Section Formations Payantes

Ce guide vous explique comment configurer et déployer la section Formations Payantes avec Supabase et Stripe.

## 📋 Prérequis

1. Compte Supabase : https://supabase.com
2. Compte Stripe : https://stripe.com
3. Compte Vercel : https://vercel.com (pour le déploiement)

## 🚀 Étapes d'Installation

### 1. Installation des Dépendances

```bash
npm install @supabase/supabase-js stripe
```

### 2. Configuration Supabase

#### 2.1 Créer un projet Supabase

1. Allez sur https://app.supabase.com
2. Créez un nouveau projet
3. Notez votre **URL** et votre **Anon Key** (Settings > API)

#### 2.2 Exécuter le schéma SQL

1. Dans Supabase Dashboard, allez dans **SQL Editor**
2. Copiez-collez le contenu de `supabase/schema.sql`
3. Exécutez le script (Run)

#### 2.3 Insérer les données de test

1. Dans **SQL Editor**, copiez-collez le contenu de `supabase/seed.sql`
2. **IMPORTANT** : Remplacez les `stripe_price_id` par vos vrais IDs Stripe (voir étape 3)
3. Exécutez le script

### 3. Configuration Stripe

#### 3.1 Créer les produits dans Stripe

1. Allez sur https://dashboard.stripe.com/products
2. Créez 3 produits :
   - **React Avancé** - $29 USD
   - **Supabase Backend** - $29 USD
   - **Android Development** - $29 USD

3. Pour chaque produit :
   - Créez un prix de **$29 USD** (one-time payment)
   - **Copiez le Price ID** (commence par `price_`)

#### 3.2 Configurer les webhooks

1. Allez dans **Developers > Webhooks**
2. Cliquez sur **Add endpoint**
3. URL : `https://votre-domaine.vercel.app/api/stripe/webhook`
4. Sélectionnez les événements :
   - `checkout.session.completed`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
   - `charge.refunded`
5. **Copiez le Webhook Secret** (commence par `whsec_`)

#### 3.3 Récupérer les clés API

1. Allez dans **Developers > API keys**
2. Copiez :
   - **Secret key** (commence par `sk_`)
   - **Publishable key** (commence par `pk_`)

### 4. Configuration des Variables d'Environnement

#### 4.1 Local (.env.local)

Créez un fichier `.env.local` à la racine :

```env
# Supabase
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_cle_anon

# Supabase Service Role (pour API routes)
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_SERVICE_ROLE_KEY=votre_cle_service_role

# Stripe
STRIPE_SECRET_KEY=sk_test_votre_cle_secrete
STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique
STRIPE_WEBHOOK_SECRET=whsec_votre_secret_webhook

# Base URL
VERCEL_URL=votre-domaine.vercel.app
NEXT_PUBLIC_BASE_URL=https://votre-domaine.com
```

#### 4.2 Vercel (Production)

1. Allez dans votre projet Vercel
2. **Settings > Environment Variables**
3. Ajoutez toutes les variables ci-dessus

### 5. Mise à jour du seed.sql

Dans `supabase/seed.sql`, remplacez les `stripe_price_id` par vos vrais IDs :

```sql
-- Exemple
stripe_price_id: 'price_1234567890'  -- Remplacez par votre vrai Price ID
```

### 6. Intégration dans le Portfolio

Le composant `FormationsPayantes` est déjà créé. Il suffit de l'ajouter dans `src/pages/Index.tsx` :

```tsx
import FormationsPayantes from "@/components/FormationsPayantes";

// Dans le return :
<FormationsPayantes />
```

### 7. Déploiement sur Vercel

#### 7.1 Structure des API Routes

Les fichiers API doivent être dans `/api/stripe/` :
- `create-checkout-session.ts`
- `webhook.ts`

#### 7.2 Configuration Vercel

Le fichier `vercel.json` est déjà configuré. Vercel détectera automatiquement les fonctions serverless.

#### 7.3 Déployer

```bash
vercel --prod
```

Ou via GitHub :
1. Poussez votre code sur GitHub
2. Connectez votre repo à Vercel
3. Vercel déploiera automatiquement

## ✅ Vérification

1. **Test local** :
   ```bash
   npm run dev
   ```
   - Allez sur http://localhost:8080
   - Vérifiez que la section Formations s'affiche
   - Testez un achat (utilisez la carte de test Stripe : `4242 4242 4242 4242`)

2. **Test production** :
   - Vérifiez que les formations se chargent depuis Supabase
   - Testez le checkout Stripe
   - Vérifiez les webhooks dans Stripe Dashboard

## 🔒 Sécurité

- ✅ RLS (Row Level Security) activé sur Supabase
- ✅ Variables d'environnement pour les clés secrètes
- ✅ Validation des webhooks Stripe
- ✅ Vérification des prix avant checkout

## 📝 Notes Importantes

1. **Stripe Test Mode** : Utilisez les clés de test (`sk_test_`, `pk_test_`) en développement
2. **Meru Payouts** : Pour configurer les payouts Meru, modifiez `create-checkout-session.ts` (lignes commentées)
3. **Traductions** : Les traductions sont déjà ajoutées dans `src/locales/` (fr, en, ht)

## 🆘 Dépannage

### Les formations ne se chargent pas
- Vérifiez les variables d'environnement Supabase
- Vérifiez la console du navigateur (F12)
- Vérifiez que RLS permet la lecture publique

### Le checkout ne fonctionne pas
- Vérifiez les variables d'environnement Stripe
- Vérifiez que les Price IDs sont corrects
- Vérifiez les logs Vercel (Functions)

### Les webhooks ne fonctionnent pas
- Vérifiez l'URL du webhook dans Stripe Dashboard
- Vérifiez le secret du webhook
- Vérifiez les logs Vercel

## 📚 Ressources

- [Documentation Supabase](https://supabase.com/docs)
- [Documentation Stripe](https://stripe.com/docs)
- [Documentation Vercel](https://vercel.com/docs)
