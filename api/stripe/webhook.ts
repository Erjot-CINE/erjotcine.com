// API Route Vercel pour les webhooks Stripe
// Déployez ce fichier dans /api/stripe/webhook.ts sur Vercel
// Configurez l'URL dans Stripe Dashboard: https://dashboard.stripe.com/webhooks

import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-12-18.acacia',
});

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sig = req.headers['stripe-signature'];
  let event: Stripe.Event;

  try {
    // Vérifier la signature du webhook
    event = stripe.webhooks.constructEvent(req.body, sig!, webhookSecret);
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  try {
    // Gérer les différents types d'événements
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Mettre à jour le statut de l'achat dans Supabase
        const { error } = await supabase
          .from('purchases')
          .update({
            status: 'completed',
            stripe_customer_id: session.customer as string,
            stripe_payment_intent_id: session.payment_intent as string,
            customer_email: session.customer_details?.email || null,
            customer_name: session.customer_details?.name || null,
          })
          .eq('stripe_session_id', session.id);

        if (error) {
          console.error('Error updating purchase:', error);
        }

        // Ici, vous pouvez ajouter d'autres actions :
        // - Envoyer un email de confirmation
        // - Accorder l'accès à la formation
        // - etc.

        break;
      }

      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log('Payment succeeded:', paymentIntent.id);
        break;
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        
        // Mettre à jour le statut en échec
        const { error } = await supabase
          .from('purchases')
          .update({
            status: 'failed',
          })
          .eq('stripe_payment_intent_id', paymentIntent.id);

        if (error) {
          console.error('Error updating failed purchase:', error);
        }
        break;
      }

      case 'charge.refunded': {
        const charge = event.data.object as Stripe.Charge;
        
        // Mettre à jour le statut en remboursé
        const { error } = await supabase
          .from('purchases')
          .update({
            status: 'refunded',
          })
          .eq('stripe_payment_intent_id', charge.payment_intent as string);

        if (error) {
          console.error('Error updating refunded purchase:', error);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return res.status(200).json({ received: true });
  } catch (error: any) {
    console.error('Webhook handler error:', error);
    return res.status(500).json({ error: 'Webhook handler failed' });
  }
}
