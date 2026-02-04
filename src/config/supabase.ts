import { createClient } from '@supabase/supabase-js';

// Configuration Supabase
// Récupérez ces valeurs depuis votre dashboard Supabase
// https://app.supabase.com/project/_/settings/api

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase n\'est pas configuré. Veuillez définir VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY dans votre fichier .env');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types pour les formations
export interface Formation {
  id: string;
  title: string;
  title_fr?: string;
  title_en?: string;
  title_ht?: string;
  description: string;
  description_fr?: string;
  description_en?: string;
  description_ht?: string;
  price: number; // Prix en USD
  level: 'débutant' | 'intermédiaire' | 'avancé';
  duration: string; // Ex: "5 heures", "10 heures"
  duration_fr?: string;
  duration_en?: string;
  duration_ht?: string;
  stripe_price_id: string; // ID du prix Stripe
  image_url?: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}
