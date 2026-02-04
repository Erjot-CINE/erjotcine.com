# Configuration EmailJS pour l'envoi d'emails

## Étapes de configuration

### 1. Créer un compte EmailJS
1. Allez sur [https://emailjs.com](https://emailjs.com)
2. Créez un compte gratuit
3. Connectez-vous à votre tableau de bord

### 2. Configurer un service email
1. Dans le tableau de bord, allez dans "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez votre fournisseur d'email (Gmail recommandé)
4. Suivez les instructions pour connecter votre compte Gmail
5. Notez le **Service ID** généré

### 3. Créer un template d'email
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. Utilisez ce template :

**Sujet :** `Nouveau message de contact - {{from_name}}`

**Contenu :**
```
Bonjour Erjot,

Vous avez reçu un nouveau message de contact depuis votre portfolio :

Nom: {{from_name}}
Email: {{from_email}}
Message: {{message}}

Vous pouvez répondre directement à cet email.

Cordialement,
Votre Portfolio
```

4. Sauvegardez le template et notez le **Template ID**

### 4. Récupérer la clé publique
1. Allez dans "Account" > "General"
2. Copiez votre **Public Key**

### 5. Configurer le projet
1. Ouvrez le fichier `src/config/emailjs.ts`
2. Remplacez les valeurs par vos vraies clés :

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'votre_service_id', // Remplacez par votre Service ID
  TEMPLATE_ID: 'votre_template_id', // Remplacez par votre Template ID
  PUBLIC_KEY: 'votre_public_key', // Remplacez par votre Public Key
  
  TO_EMAIL: 'erjotcine@gmail.com',
};
```

### 6. Tester le système
1. Lancez votre application : `npm run dev`
2. Ouvrez le formulaire de contact
3. Testez avec une vraie adresse email
4. Vérifiez que vous recevez l'email sur erjotcine@gmail.com

## Fonctionnalités implémentées

✅ **Validation email en temps réel**
- Vérification du format d'email
- Validation des domaines courants
- Indicateurs visuels (icônes de validation)
- Messages d'erreur en temps réel

✅ **Envoi d'emails sécurisé**
- Utilisation d'EmailJS (service fiable)
- Protection contre le spam
- Envoi direct vers erjotcine@gmail.com
- Possibilité de répondre directement

✅ **Interface utilisateur améliorée**
- Indicateurs de chargement
- Validation visuelle
- Messages de confirmation
- Bouton désactivé pendant l'envoi

## Limites du plan gratuit EmailJS
- 200 emails/mois
- 2 services email
- 2 templates
- Support par email

Pour plus d'emails, vous pouvez passer au plan payant.
