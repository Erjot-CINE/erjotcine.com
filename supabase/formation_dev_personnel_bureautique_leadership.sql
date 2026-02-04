-- ============================================
-- 4 FORMATIONS : Dev. Personnel | Bureautique | Leadership | Piano
-- ============================================
-- Supabase Dashboard → SQL Editor → Collez ce script → Run
-- Puis remplacez les stripe_price_id par vos vrais IDs Stripe (un produit par formation)
-- ============================================

-- Formation 1 : Développement Personnel (20 $ US)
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
  'Développement Personnel',
  'Développement Personnel',
  'Personal Development',
  'Devlopman Pèsonèl',
  'Formation dédiée au développement personnel : confiance en soi, gestion du stress, fixation d''objectifs et mindset pour atteindre vos ambitions.',
  'Formation dédiée au développement personnel : confiance en soi, gestion du stress, fixation d''objectifs et mindset pour atteindre vos ambitions.',
  'Dedicated course on personal development: self-confidence, stress management, goal setting and mindset to achieve your ambitions.',
  'Fòmasyon sou devlopman pèsonèl : konfyans nan tèt ou, jesyon estrès, objektif ak mindset pou rive nan ambisyon ou.',
  20.00,
  'price_formation_dev_personnel',
  'débutant',
  '8 heures',
  '8 heures',
  '8 hours',
  '8 èdtan',
  'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop',
  true
);

-- Formation 2 : Apprenez l'Informatique Bureautique (29 $ US)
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
  'Informatique Bureautique',
  'Apprenez l''Informatique Bureautique',
  'Office Computing',
  'Enfòmatik Bireo',
  'Maîtrisez les outils bureautiques essentiels : Word, Excel, PowerPoint. Rédaction, tableaux, présentations et bonnes pratiques pour le travail au bureau.',
  'Maîtrisez les outils bureautiques essentiels : Word, Excel, PowerPoint. Rédaction, tableaux, présentations et bonnes pratiques pour le travail au bureau.',
  'Master essential office tools: Word, Excel, PowerPoint. Writing, spreadsheets, presentations and best practices for the office.',
  'Mètize zouti bireo esansyèl : Word, Excel, PowerPoint. Rédaksyon, tablo, prezantasyon ak bon pratik pou travay nan biwo.',
  29.00,
  'price_formation_bureautique',
  'débutant',
  '12 heures',
  '12 heures',
  '12 hours',
  '12 èdtan',
  'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop',
  true
);

-- Formation 3 : Leadership (25 $ US)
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
  'Leadership',
  'Leadership',
  'Leadership',
  'Lidèchip',
  'Développez vos compétences en leadership : communication, gestion d''équipe, prise de décision et motivation pour devenir un leader efficace.',
  'Développez vos compétences en leadership : communication, gestion d''équipe, prise de décision et motivation pour devenir un leader efficace.',
  'Develop your leadership skills: communication, team management, decision-making and motivation to become an effective leader.',
  'Devlope konpetans ou nan lidèchip : kominikasyon, jesyon ekip, pran desizyon ak motivasyon pou vin yon lidè efikas.',
  25.00,
  'price_formation_leadership',
  'intermédiaire',
  '10 heures',
  '10 heures',
  '10 hours',
  '10 èdtan',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop',
  true
);

-- Formation 4 : Piano (29 $ US)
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
  'Apprenez le Piano',
  'Apprenez le Piano',
  'Learn Piano',
  'Aprann Pyano',
  'Formation complète pour apprendre le piano : lecture de partitions, solfège de base, techniques de jeu et morceaux progressifs pour tous niveaux.',
  'Formation complète pour apprendre le piano : lecture de partitions, solfège de base, techniques de jeu et morceaux progressifs pour tous niveaux.',
  'Complete course to learn piano: sheet music reading, basic music theory, playing techniques and progressive pieces for all levels.',
  'Fòmasyon konplè pou aprann pyano : lekti patisyon, solfèj de baz, teknik jwe ak moso progresif pou tout nivo.',
  29.00,
  'price_formation_piano',
  'débutant',
  '10 heures',
  '10 heures',
  '10 hours',
  '10 èdtan',
  'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=600&fit=crop',
  true
);
