import React from "react";
import { Dropdown } from "antd";
import { RiEnglishInput } from "react-icons/ri";

import { LayoutDirection } from "@crema/constants/AppEnums";
import {
  useLocaleActionsContext,
  useLocaleContext,
} from "@crema/context/AppContextProvider/LocaleContextProvider";
import { useLayoutActionsContext } from "@crema/context/AppContextProvider/LayoutContextProvider";
import { LanguageProps } from "@crema/types/models/Apps";

import languageData from "./data";
import {
  StyledLangBtn,
  StyledLangIcon,
  StyledLangText,
  StyledLangItem,
} from "./index.styled";

type AppLanguageSwitcherProps = {
  iconOnly?: boolean;
};
const AppLanguageSwitcher: React.FC<AppLanguageSwitcherProps> = () => {
  const { rtlLocale, locale } = useLocaleContext();
  const { updateLocale } = useLocaleActionsContext();
  const { updateDirection } = useLayoutActionsContext();

  const changeLanguage = (language: LanguageProps) => {
    if (rtlLocale.indexOf(language.locale) !== -1) {
      updateDirection(LayoutDirection.RTL);
    } else {
      updateDirection(LayoutDirection.LTR);
    }
    updateLocale(language);

  };


  const items = languageData.map((language, index) => {
    return {
      key: index,
      label: (
        <StyledLangItem key={index} onClick={() => changeLanguage(language)}>
          <h4>{language.name}</h4>
        </StyledLangItem>
      ),
    };
  });

  return (
    <>
      <Dropdown
        menu={{ items }}
        trigger={["click"]}
        overlayStyle={{ zIndex: 1052 }}
      >
        <StyledLangBtn
          className="ant-dropdown-link langBtn"
          onClick={(e) => e.preventDefault()}
        >
          <StyledLangIcon>
            {locale.locale === "np" ? "ने" : <RiEnglishInput />}
          </StyledLangIcon>
          <StyledLangText className="lang-text">{locale.name}</StyledLangText>
        </StyledLangBtn>
      </Dropdown>
    </>
  );
};

export default AppLanguageSwitcher;

