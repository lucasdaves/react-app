import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Importação direta dos seus arquivos JSON
import ptBR from "../locales/pt-BR.json";
import enUS from "../locales/en-US.json";

const resources = {
  "pt-BR": { translation: ptBR },
  "en-US": { translation: enUS },
};

i18n
  // Detecta o idioma do navegador do usuário
  .use(LanguageDetector)
  // Passa a instância para o react-i18next
  .use(initReactI18next)
  // Inicializa
  .init({
    resources,
    fallbackLng: "pt-BR", // Idioma de segurança se o detector falhar
    interpolation: {
      escapeValue: false, // O React já é seguro contra XSS por padrão
    },
  });

export default i18n;
