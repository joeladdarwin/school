
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: false,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: require('./locales/en.json'),
      },
      ta: {
        translation: require('./locales/ta.json'),
      },
      hi: {
        translation: require('./locales/hi.json'),
      },
      ml: {
        translation: require('./locales/ml.json'),
      },
      mr: {
        translation: require('./locales/mr.json'),
      }
    },
  });

export default i18n;
