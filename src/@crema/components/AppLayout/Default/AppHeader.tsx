import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useIntl } from "react-intl";
import { useNavigate, Link } from "react-router-dom";
import { Dropdown, AutoComplete, Input } from "antd";
import type { SelectProps } from "antd/es/select";
import AppLogo from "../components/AppLogo";
import AppLanguageSwitcher from "../../AppLanguageSwitcher";
import AppHeaderMessages from "../../AppHeaderMessages";
import AppNotifications from "../../AppNotifications";
import { FiMoreVertical } from "react-icons/fi";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import {
  StyledAppHeader,
  StyledAppHeaderSectionDesk,
  StyledAppHeaderSectionMobile,
} from "./index.styled";
import { StyledDropdownWrapper } from "../index.styled";
import { allowMultiLanguage } from "../../../constants/AppConst";
import { RootState } from "@/store/store";

const items = [
  { key: 1, label: <AppHeaderMessages /> },
  { key: 2, label: <AppNotifications /> },
  { key: 3, label: <AppLanguageSwitcher /> },
];

type Props = {
  onToggleSidebar: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
};

const AppHeader: React.FC<Props> = ({ isCollapsed, onToggleSidebar }) => {
  const { messages } = useIntl();
  const navigate = useNavigate();
  const { stocks } = useSelector((state: RootState) => state.market);

  const [searchValue, setSearchValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [autoCompleteOpen, setAutoCompleteOpen] = useState(false);

  const options: SelectProps["options"] = useMemo(
    () =>
      stocks.map((stock:any) => ({
        value: stock.stock.symbol,
        label: `${stock.stock.symbol} - ${stock.stock.name}`,
      })),
    [stocks]
  );

  const handleClear = () => {
    setSearchValue("");
    setFocused(false);
    setAutoCompleteOpen(false);
  };

  return (
    <StyledAppHeader>
      <a className="trigger" onClick={() => onToggleSidebar(!isCollapsed)}>
        <AiOutlineMenu />
      </a>
      <Link to="/portfolio/dashboards">
        <AppLogo />
      </Link>

      <AutoComplete
        value={searchValue}
        options={options}
        style={{ width: "100%" }}
        open={autoCompleteOpen}
        onDropdownVisibleChange={(open) => setAutoCompleteOpen(open)}
        filterOption={(inputValue, option) => {
          if (typeof option?.label === "string") {
            return option.label
              .toLowerCase()
              .includes(inputValue.toLowerCase());
          }
          return false;
        }}
        onChange={(val) => {
          setSearchValue(val);
          setAutoCompleteOpen(!!val);
        }}
        onSelect={(value) => {
          navigate(`/stocks/${value}`);
          setAutoCompleteOpen(false);
        }}
      >
        <Input
          placeholder={messages["common.searchSymbols"] as string}
          onFocus={() => {
            setFocused(true);
            if (searchValue) setAutoCompleteOpen(true);
          }}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              handleClear();
            }
          }}
          suffix={
            (focused || searchValue) && (
              <AiOutlineClose
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                style={{
                  cursor: "pointer",
                  fontSize: "16px",
                  color: "#999",
                }}
              />
            )
          }
        />
      </AutoComplete>

      <StyledAppHeaderSectionDesk>
        {allowMultiLanguage && <AppLanguageSwitcher />}
        <AppHeaderMessages />
        <AppNotifications />
      </StyledAppHeaderSectionDesk>

      <StyledAppHeaderSectionMobile>
        <StyledDropdownWrapper>
          <Dropdown
            menu={{ items }}
            overlayClassName="dropdown-wrapper"
            getPopupContainer={(triggerNode) => triggerNode}
            trigger={["click"]}
          >
            <a
              className="ant-dropdown-link-mobile"
              onClick={(e) => e.preventDefault()}
            >
              <FiMoreVertical />
            </a>
          </Dropdown>
        </StyledDropdownWrapper>
      </StyledAppHeaderSectionMobile>
    </StyledAppHeader>
  );
};

export default AppHeader;