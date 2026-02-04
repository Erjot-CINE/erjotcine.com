-- ============================================
-- SCHEMA SUPABASE : FORMATIONS PAYANTES
-- ============================================
-- Ce fichier contient la structure de la base de données
-- pour gérer les formations payantes avec Stripe
-- ============================================

-- Table: formations
-- Stocke les informations des formations disponibles
CREATE TABLE IF NOT EXISTS formations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Titre multilingue
  title TEXT NOT NULL, -- Titre par défaut (français)
  title_fr TEXT,
  title_en TEXT,
  title_ht TEXT,
  
  -- Description multilingue
  description TEXT NOT NULL, -- Description par défaut (français)
  description_fr TEXT,
  description_en TEXT,
  description_ht TEXT,
  
  -- Informations de prix et paiement
  price DECIMAL(10, 2) NOT NULL, -- Prix en USD
  stripe_price_id TEXT UNIQUE NOT NULL, -- ID du prix Stripe (ex: price_xxx)
  
  -- Informations pédagogiques
  level TEXT NOT NULL CHECK (level IN ('débutant', 'intermédiaire', 'avancé')),
  duration TEXT NOT NULL, -- Durée par défaut (français)
  duration_fr TEXT,
  duration_en TEXT,
  duration_ht TEXT,
  
  -- Médias
  image_url TEXT,
  
  -- Métadonnées
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_formations_is_active ON formations(is_active);
CREATE INDEX IF NOT EXISTS idx_formations_level ON formations(level);
CREATE INDEX IF NOT EXISTS idx_formations_stripe_price_id ON formations(stripe_price_id);

-- Table: purchases
-- Stocke les achats de formations (pour tracking)
CREATE TABLE IF NOT EXISTS purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  formation_id UUID NOT NULL REFERENCES formations(id) ON DELETE CASCADE,
  
  -- Informations Stripe
  stripe_session_id TEXT UNIQUE NOT NULL,
  stripe_customer_id TEXT,
  stripe_payment_intent_id TEXT,
  
  -- Informations client
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  
  -- Statut
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded')),
  
  -- Montant
  amount DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'usd',
  
  -- Métadonnées
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index pour les purchases
CREATE INDEX IF NOT EXISTS idx_purchases_formation_id ON purchases(formation_id);
CREATE INDEX IF NOT EXISTS idx_purchases_stripe_session_id ON purchases(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_purchases_status ON purchases(status);
CREATE INDEX IF NOT EXISTS idx_purchases_customer_email ON purchases(customer_email);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Activer RLS sur les tables
ALTER TABLE formations ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchases ENABLE ROW LEVEL SECURITY;

-- Politique RLS pour formations : Lecture publique des formations actives
CREATE POLICY "Formations are viewable by everyone"
  ON formations
  FOR SELECT
  USING (is_active = true);

-- Politique RLS pour purchases : 
-- - Les utilisateurs peuvent voir leurs propres achats (si authentifiés)
-- - Pour l'instant, on permet la lecture publique (vous pouvez restreindre plus tard)
CREATE POLICY "Purchases are viewable by owner"
  ON purchases
  FOR SELECT
  USING (true); -- Modifiez selon vos besoins d'authentification

-- Politique RLS pour purchases : Insertion publique (pour l'API)
CREATE POLICY "Purchases can be inserted by API"
  ON purchases
  FOR INSERT
  WITH CHECK (true);

-- Politique RLS pour purchases : Mise à jour par l'API
CREATE POLICY "Purchases can be updated by API"
  ON purchases
  FOR UPDATE
  USING (true);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Fonction pour mettre à jour updated_at automatiquement
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger pour formations
CREATE TRIGGER update_formations_updated_at
  BEFORE UPDATE ON formations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Trigger pour purchases
CREATE TRIGGER update_purchases_updated_at
  BEFORE UPDATE ON purchases
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- COMMENTAIRES
-- ============================================

COMMENT ON TABLE formations IS 'Table des formations payantes disponibles';
COMMENT ON TABLE purchases IS 'Table des achats de formations avec tracking Stripe';
COMMENT ON COLUMN formations.stripe_price_id IS 'ID du prix Stripe (ex: price_1ABC123...)';
COMMENT ON COLUMN purchases.stripe_session_id IS 'ID de la session Stripe Checkout';
COMMENT ON COLUMN purchases.status IS 'Statut: pending, completed, failed, refunded';
