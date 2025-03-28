import React from "react";
import { useSidebarContext } from "@crema/context/AppContextProvider/SidebarContextProvider";
import { StyledAppLogo } from "./index.styled";

type AppLogoProps = {
  hasSidebarColor?: boolean;
};
const AppLogo: React.FC<AppLogoProps> = ({ hasSidebarColor }) => {
  const { sidebarColorSet } = useSidebarContext();
  return (
    <StyledAppLogo>
      {hasSidebarColor && sidebarColorSet.mode === "dark" ? (
        <div>
          <a href="/portfolio/dashboards">
            <img src="/assets/images/logo.png" alt="nepse-trends-logo" />
          </a>
        </div>
      ) : (
        <div>
          <a href="/portfolio/dashboards">
            <img src="/assets/images/logo.png" alt="nepse-trends-logo" />
          </a>
        </div>
      )}
    </StyledAppLogo>
  );
};

export default AppLogo;
