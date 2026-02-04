// Configuration EmailJS
// Pour utiliser ce service, vous devez :
// 1. Créer un compte sur https://emailjs.com
// 2. Créer un service email (Gmail, Outlook, etc.)
// 3. Créer un template d'email
// 4. Récupérer vos clés d'API

export const EMAILJS_CONFIG = {
  // Clés EmailJS configurées
  SERVICE_ID: 'service_6b5lszr', // Service ID
  TEMPLATE_ID: 'template_oh634mi', // Template ID
  PUBLIC_KEY: 'H6vPL8gZs7rwWrpR0', // Public Key
  
  // Email de destination
  TO_EMAIL: 'erjotcinesys@gmail.com',
};

// Template d'email recommandé pour EmailJS :
/*
Sujet: Nouveau message de contact - {{from_name}}

Bonjour Erjot,

Vous avez reçu un nouveau message de contact depuis votre portfolio :

Nom: {{from_name}}
Email: {{from_email}}
Message: {{message}}

Vous pouvez répondre directement à cet email.

Cordialement,
Votre Portfolio
*/
