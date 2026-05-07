import { useTranslation } from "react-i18next";

export type LanguageCode = "pt-BR" | "en-US";

export interface LanguageOption {
  code: LanguageCode;
  labelKey: string;
}

export const useLocalization = () => {
  const { t, i18n } = useTranslation();
  const currentLanguage = (i18n.resolvedLanguage ||
    i18n.language ||
    "pt-BR") as LanguageCode;

  const changeLanguage = (languageCode: LanguageCode) => {
    i18n.changeLanguage(languageCode);
  };

  const availableLanguages: LanguageOption[] = [
    { code: "pt-BR", labelKey: "language.ptBR" },
    { code: "en-US", labelKey: "language.enUS" },
  ];

  return { t, currentLanguage, changeLanguage, availableLanguages };
};
