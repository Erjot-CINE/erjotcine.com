// API Route Vercel pour créer une session Stripe Checkout
// Déployez ce fichier dans /api/stripe/create-checkout-session.ts sur Vercel

import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

// Configuration Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

// Configuration Supabase
const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!; // Clé service pour bypass RLS
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// URL de base (pour les redirections)
const baseUrl = process.env.VERCEL_URL 
  ? `https://${process.env.VERCEL_URL}` 
  : process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080';

export default async function handler(req: any, res: any) {
  // Seulement POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { priceId, formationId, formationTitle } = req.body;

    // Validation
    if (!priceId || !formationId) {
      return res.status(400).json({ 
        error: 'Missing required fields: priceId and formationId' 
      });
    }

    // Vérifier que la formation existe et est active
    const { data: formation, error: formationError } = await supabase
      .from('formations')
      .select('*')
      .eq('id', formationId)
      .eq('is_active', true)
      .single();

    if (formationError || !formation) {
      return res.status(404).json({ 
        error: 'Formation not found or inactive' 
      });
    }

    // Vérifier que le priceId correspond
    if (formation.stripe_price_id !== priceId) {
      return res.status(400).json({ 
        error: 'Price ID mismatch' 
      });
    }

    // Créer la session Stripe Checkout
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/formations?canceled=true`,
      metadata: {
        formation_id: formationId,
        formation_title: formationTitle || formation.title,
      },
      // Configuration pour Meru (si nécessaire)
      // payment_intent_data: {
      //   application_fee_amount: Math.round(formation.price * 100 * 0.02), // 2% de frais
      // },
    });

    // Enregistrer la session dans Supabase (purchase pending)
    const { error: purchaseError } = await supabase
      .from('purchases')
      .insert({
        formation_id: formationId,
        stripe_session_id: session.id,
        customer_email: session.customer_email || null,
        status: 'pending',
        amount: formation.price,
        currency: 'usd',
      });

    if (purchaseError) {
      console.error('Error saving purchase:', purchaseError);
      // Ne pas échouer la requête si l'enregistrement échoue
    }

    return res.status(200).json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error: any) {
    console.error('Stripe checkout error:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
}
