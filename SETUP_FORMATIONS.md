# 🎓 Configuration Rapide : Formations Payantes

## ⚡ Checklist de Déploiement

### ✅ 1. Dépendances Installées
```bash
npm install @supabase/supabase-js stripe
```

### ✅ 2. Supabase Configuré
- [ ] Projet Supabase créé
- [ ] `schema.sql` exécuté dans SQL Editor
- [ ] `seed.sql` exécuté (avec vrais Stripe Price IDs)
- [ ] Variables d'environnement configurées

### ✅ 3. Stripe Configuré
- [ ] 3 produits créés ($29 chacun)
- [ ] Price IDs copiés et mis dans `seed.sql`
- [ ] Webhook configuré sur Vercel
- [ ] Clés API copiées

### ✅ 4. Variables d'Environnement
Créez `.env.local` :
```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...
```

### ✅ 5. Déploiement Vercel
- [ ] Code poussé sur GitHub
- [ ] Variables d'environnement ajoutées dans Vercel
- [ ] Webhook URL configuré dans Stripe

## 📁 Fichiers Créés

### Frontend
- ✅ `src/components/FormationsPayantes.tsx` - Composant principal
- ✅ `src/config/supabase.ts` - Configuration Supabase
- ✅ `src/locales/*.json` - Traductions (fr/en/ht)

### Backend
- ✅ `supabase/schema.sql` - Structure de la base de données
- ✅ `supabase/seed.sql` - Données de test
- ✅ `api/stripe/create-checkout-session.ts` - API Checkout
- ✅ `api/stripe/webhook.ts` - API Webhook

### Configuration
- ✅ `vercel.json` - Configuration Vercel
- ✅ `.env.example` - Template variables d'environnement

## 🚀 Prochaines Étapes

1. **Installer les dépendances** :
   ```bash
   npm install @supabase/supabase-js stripe
   ```

2. **Configurer Supabase** :
   - Exécutez `supabase/schema.sql`
   - Exécutez `supabase/seed.sql` (après avoir créé les produits Stripe)

3. **Configurer Stripe** :
   - Créez 3 produits à $29
   - Copiez les Price IDs
   - Configurez le webhook

4. **Variables d'environnement** :
   - Copiez `.env.example` en `.env.local`
   - Remplissez toutes les valeurs

5. **Tester localement** :
   ```bash
   npm run dev
   ```

6. **Déployer sur Vercel** :
   ```bash
   vercel --prod
   ```

## 📝 Notes

- Les traductions sont déjà intégrées (fr/en/ht)
- Le composant est déjà ajouté dans `Index.tsx`
- Les API routes sont prêtes pour Vercel
- RLS est configuré pour la sécurité

## 🆘 Support

Consultez `README_FORMATIONS.md` pour le guide complet.
