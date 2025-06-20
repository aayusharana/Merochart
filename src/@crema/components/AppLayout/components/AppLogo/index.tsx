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
          <img
            src="/assets/images/mero-chart-logo.png"
            alt="nepse-trends-logo"
          />
        </div>
      ) : (
        <div>
          <img
            src="/assets/images/mero-chart-logo.png"
            alt="nepse-trends-logo"
          />
        </div>
      )}
    </StyledAppLogo>
  );
};

export default AppLogo;
