import React, { useEffect, useState } from "react";
import { getRouteMenus } from "./VerticalMenuUtils";
import clsx from "clsx";
import defaultConfig from "@crema/constants/defaultConfig";
import { useSidebarContext } from "@crema/context/AppContextProvider/SidebarContextProvider";
import { MenuStyle } from "@crema/constants/AppEnums";
import { StyledVerticalNav } from "./index.styled";
import { useLocation } from "react-router-dom";
import { RouterConfigData } from "@crema/types/models/Apps";
import { useIntl } from "react-intl";

type Props = {
  routesConfig: RouterConfigData[];
};

const AppVerticalNav: React.FC<Props> = ({ routesConfig }) => {
  const { menuStyle, sidebarColorSet } = useSidebarContext();
  const { pathname } = useLocation();
  const selectedKeys = pathname.substr(1).split("/");
  const [openKeys, setOpenKeys] = useState<string[]>([]);

  console.log(selectedKeys[0]);
  useEffect(() => {
    // Open the parent menu when navigating to a child route
    // if (selectedKeys.length > 1) {
    //   setOpenKeys([selectedKeys[0]]);
    // }
  }, [pathname]);

  // const onOpenChange = (keys: string[]) => {
  //   setOpenKeys(keys);
  //   console.log({ keys });
  // };

  const onOpenChange = (keys: string[]) => {
    if (keys.length > 0) {
      setOpenKeys([keys[keys.length - 1]]);
    } else {
      setOpenKeys([]);
    }
  };

  const { messages } = useIntl();

  return (
    <StyledVerticalNav
      theme={sidebarColorSet}
      color={sidebarColorSet?.sidebarMenuSelectedTextColor}
      mode="inline"
      openKeys={openKeys}
      onOpenChange={onOpenChange}
      selectedKeys={[pathname]}
      items={getRouteMenus(routesConfig, messages)}
    />
  );
};

export default AppVerticalNav;
