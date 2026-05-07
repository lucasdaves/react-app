import {
  useLocalization,
  type LanguageCode,
} from "../../hooks/useLocalization";
import { Typography } from "../Typography";

import iconBr from "../../assets/icons/br-flag.svg";
import iconUs from "../../assets/icons/us-flag.svg";

const languageIcons: Record<LanguageCode, string> = {
  "pt-BR": iconBr,
  "en-US": iconUs,
};

export const LanguageSelector = () => {
  const { currentLanguage, changeLanguage, availableLanguages, t } =
    useLocalization();

  return (
    <div className="flex bg-surface p-1 rounded-lg border border-neutral/10 w-fit">
      {availableLanguages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200 ${
            currentLanguage === lang.code
              ? "bg-primary text-background shadow-sm"
              : "text-neutral hover:bg-neutral/5"
          }`}
        >
          <img
            src={languageIcons[lang.code]}
            alt={t(lang.labelKey)}
            className="text-lg"
          />
          <Typography
            variant="body"
            className={`font-medium ${currentLanguage === lang.code ? "text-inherit" : ""}`}
          >
            {t(lang.labelKey)}
          </Typography>
        </button>
      ))}
    </div>
  );
};
