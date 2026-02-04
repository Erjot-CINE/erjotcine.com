-- ============================================
-- AJOUTER UNE NOUVELLE FORMATION
-- ============================================
-- 1. Remplacez les valeurs entre « ... » ci-dessous
-- 2. Supabase Dashboard → SQL Editor → Collez ce script → Run
-- 3. Rechargez votre site : la formation apparaît
-- ============================================

INSERT INTO formations (
  id,
  title, title_fr, title_en, title_ht,
  description, description_fr, description_en, description_ht,
  price,
  stripe_price_id,
  level,
  duration, duration_fr, duration_en, duration_ht,
  image_url,
  is_active
) VALUES (
  gen_random_uuid(),
  -- Titre (obligatoire)
  '« Titre par défaut (français) »',
  '« Titre français »',
  '« Titre anglais »',
  '« Titre créole »',
  -- Description (obligatoire)
  '« Description courte en français. »',
  '« Description française »',
  '« Description in English. »',
  '« Deskripsyon an kreyòl. »',
  -- Prix en USD (obligatoire)
  29.00,
  -- Stripe Price ID (obligatoire) — créez le produit dans Stripe puis copiez l'ID (ex: price_1ABC...)
  '« price_VOTRE_ID_STRIPE »',
  -- Niveau : uniquement 'débutant' | 'intermédiaire' | 'avancé'
  '« débutant »',
  -- Durée (obligatoire)
  '« 8 heures »',
  '« 8 heures »',
  '« 8 hours »',
  '« 8 èdtan »',
  -- Image (optionnel) — URL d'une image, ou NULL
  'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
  -- Visible sur le site
  true
);
