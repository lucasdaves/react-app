import { useTheme } from "../../hooks/useTheme";
import { useLocalization } from "../../hooks/useLocalization";
import { Surface } from "../Surface";
import { Typography } from "../Typography";
import { buttonStyles } from "./styles";

import iconSun from "../../assets/icons/sun.svg";
import iconMoon from "../../assets/icons/moon.svg";

const themeIcons = { light: iconSun, dark: iconMoon };

export const ThemeSelector = () => {
  const { theme, setTheme, availableThemes } = useTheme();
  const { t } = useLocalization();

  return (
    <Surface variant="glass" rounded="full" padding="xs" className="flex">
      {availableThemes.map((option) => {
        const isActive = theme === option.code;
        return (
          <button
            key={option.code}
            onClick={() => setTheme(option.code)}
            // Usando rounded-full aqui também para combinar com o Surface
            className={buttonStyles({ isActive, className: "rounded-full" })}
          >
            <img src={themeIcons[option.code]} className="w-5 h-5" alt="" />
            <Typography
              variant="body"
              className={isActive ? "text-inherit font-medium" : ""}
            >
              {t(option.labelKey)}
            </Typography>
          </button>
        );
      })}
    </Surface>
  );
};
