# 🚀 Configuration Rapide EmailJS - 5 minutes

## ⚡ Étapes rapides pour activer l'envoi d'emails

### 1. Créer un compte EmailJS (2 minutes)
1. Allez sur [https://emailjs.com](https://emailjs.com)
2. Cliquez sur "Sign Up" (gratuit)
3. Créez votre compte avec votre email

### 2. Configurer Gmail (1 minute)
1. Dans le tableau de bord, cliquez sur "Email Services"
2. Cliquez sur "Add New Service"
3. Choisissez "Gmail"
4. Connectez votre compte Gmail (erjotcine@gmail.com)
5. **Copiez le Service ID** (ex: `service_abc123`)

### 3. Créer le template (1 minute)
1. Allez dans "Email Templates"
2. Cliquez sur "Create New Template"
3. **Sujet :** `Nouveau message de contact - {{from_name}}`
4. **Contenu :**
```
Bonjour Erjot,

Nouveau message de contact :

Nom: {{from_name}}
Email: {{from_email}}
Message: {{message}}

Répondre à: {{reply_to}}
```
5. **Copiez le Template ID** (ex: `template_xyz789`)

### 4. Récupérer la clé publique (30 secondes)
1. Allez dans "Account" > "General"
2. **Copiez la Public Key** (ex: `user_abc123def456`)

### 5. Mettre à jour le code (30 secondes)
1. Ouvrez `src/config/emailjs.ts`
2. Remplacez les valeurs :

```typescript
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'votre_service_id_ici',     // Ex: service_abc123
  TEMPLATE_ID: 'votre_template_id_ici',   // Ex: template_xyz789
  PUBLIC_KEY: 'votre_public_key_ici',     // Ex: user_abc123def456
  
  TO_EMAIL: 'erjotcine@gmail.com',
};
```

### 6. Tester (30 secondes)
1. Sauvegardez le fichier
2. Rafraîchissez votre navigateur
3. Testez le formulaire de contact
4. Vérifiez votre boîte email !

## 🎯 Résultat attendu
- ✅ Validation email en temps réel
- ✅ Envoi d'email vers erjotcine@gmail.com
- ✅ Possibilité de répondre directement
- ✅ Messages de confirmation

## 🆘 Si ça ne marche pas
1. Vérifiez la console du navigateur (F12)
2. Vérifiez que les clés sont correctes
3. Vérifiez que Gmail est bien connecté dans EmailJS
4. Vérifiez que le template est sauvegardé

## 📧 Limites du plan gratuit
- 200 emails/mois
- 2 services email
- 2 templates
- Suffisant pour un portfolio personnel
