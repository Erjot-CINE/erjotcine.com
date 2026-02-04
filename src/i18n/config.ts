import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from '../locales/en.json';
import frTranslations from '../locales/fr.json';
import htTranslations from '../locales/ht.json';

i18n
  .use(LanguageDetector) // Détecte automatiquement la langue du navigateur
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      fr: {
        translation: frTranslations,
      },
      ht: {
        translation: htTranslations,
      },
    },
    fallbackLng: 'fr', // Langue par défaut si la détection échoue
    supportedLngs: ['en', 'fr', 'ht'], // Langues supportées
    detection: {
      // Ordre de détection de la langue
      order: ['localStorage', 'navigator', 'htmlTag'],
      // Cache la langue choisie dans localStorage
      caches: ['localStorage'],
      // Cherche dans l'attribut lang de la balise html
      lookupLocalStorage: 'i18nextLng',
      // Convertit les codes de langue complets (ex: fr-FR) en codes simples (ex: fr)
      convertDetectedLanguage: (lng: string) => {
        // Si la langue détectée commence par 'ht' (ht-HT, ht-FR, etc.), retourner 'ht'
        if (lng.startsWith('ht')) return 'ht';
        // Sinon, retourner les 2 premiers caractères (fr-FR -> fr, en-US -> en)
        return lng.split('-')[0];
      },
    },
    interpolation: {
      escapeValue: false, // React échappe déjà les valeurs
    },
    react: {
      useSuspense: false, // Évite les problèmes de suspense
    },
  });

export default i18n;
