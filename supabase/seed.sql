-- ============================================
-- DONNÉES DE TEST : FORMATIONS
-- ============================================
-- Insère 3 formations de test pour le développement
-- ============================================

-- IMPORTANT: Remplacez les stripe_price_id par vos vrais IDs Stripe
-- Créez d'abord les produits et prix dans Stripe Dashboard
-- https://dashboard.stripe.com/products

-- Formation 1: React Avancé
INSERT INTO formations (
  id,
  title, title_fr, title_en, title_ht,
  description, description_fr, description_en, description_ht,
  price,
  stripe_price_id, -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  level,
  duration, duration_fr, duration_en, duration_ht,
  image_url,
  is_active
) VALUES (
  gen_random_uuid(),
  'Maîtrisez React Avancé',
  'Maîtrisez React Avancé',
  'Master Advanced React',
  'Mètize React Avanse',
  'Formation complète sur React avancé : hooks personnalisés, performance, patterns avancés, et bien plus.',
  'Formation complète sur React avancé : hooks personnalisés, performance, patterns avancés, et bien plus.',
  'Complete course on advanced React: custom hooks, performance, advanced patterns, and more.',
  'Fòmasyon konplè sou React avanse : hooks personnalisé, pèfòmans, modèl avanse, ak plis ankò.',
  29.00,
  'price_1234567890', -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  'avancé',
  '10 heures',
  '10 heures',
  '10 hours',
  '10 èdtan',
  'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
  true
);

-- Formation 2: Supabase Backend
INSERT INTO formations (
  id,
  title, title_fr, title_en, title_ht,
  description, description_fr, description_en, description_ht,
  price,
  stripe_price_id, -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  level,
  duration, duration_fr, duration_en, duration_ht,
  image_url,
  is_active
) VALUES (
  gen_random_uuid(),
  'Développement Backend avec Supabase',
  'Développement Backend avec Supabase',
  'Backend Development with Supabase',
  'Devlopman Backend ak Supabase',
  'Apprenez à créer des backends robustes avec Supabase : authentification, base de données, storage, et fonctions serverless.',
  'Apprenez à créer des backends robustes avec Supabase : authentification, base de données, storage, et fonctions serverless.',
  'Learn to build robust backends with Supabase: authentication, database, storage, and serverless functions.',
  'Aprann kreye backend solid ak Supabase : otantifikasyon, baz done, depo, ak fonksyon serverless.',
  29.00,
  'price_0987654321', -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  'intermédiaire',
  '8 heures',
  '8 heures',
  '8 hours',
  '8 èdtan',
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
  true
);

-- Formation 3: Android Development
INSERT INTO formations (
  id,
  title, title_fr, title_en, title_ht,
  description, description_fr, description_en, description_ht,
  price,
  stripe_price_id, -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  level,
  duration, duration_fr, duration_en, duration_ht,
  image_url,
  is_active
) VALUES (
  gen_random_uuid(),
  'Développement Android de A à Z',
  'Développement Android de A à Z',
  'Android Development from A to Z',
  'Devlopman Android de A rive Z',
  'Formation complète pour créer des applications Android : Kotlin, Jetpack Compose, architecture MVVM, et publication sur Play Store.',
  'Formation complète pour créer des applications Android : Kotlin, Jetpack Compose, architecture MVVM, et publication sur Play Store.',
  'Complete course to build Android apps: Kotlin, Jetpack Compose, MVVM architecture, and Play Store publishing.',
  'Fòmasyon konplè pou kreye aplikasyon Android : Kotlin, Jetpack Compose, achitekti MVVM, ak piblikasyon sou Play Store.',
  29.00,
  'price_1122334455', -- ⚠️ REMPLACEZ par votre vrai Stripe Price ID
  'débutant',
  '12 heures',
  '12 heures',
  '12 hours',
  '12 èdtan',
  'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
  true
);

-- ============================================
-- NOTES IMPORTANTES
-- ============================================
-- 1. Créez d'abord les produits dans Stripe Dashboard
-- 2. Pour chaque produit, créez un prix de $29 USD
-- 3. Copiez les Price IDs (commencent par price_)
-- 4. Remplacez les valeurs 'price_1234567890' ci-dessus
-- 5. Exécutez ce script dans Supabase SQL Editor
-- ============================================
