import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRoutes } from "react-router-dom";
import { useUrlSearchParams } from "use-url-search-params";

import AppContentView from "@crema/components/AppContentView";
import { Layouts } from "@crema/components/AppLayout";
// import { useAuthUser } from "@crema/hooks/AuthHooks";
import {
  useLayoutActionsContext,
  useLayoutContext,
} from "@crema/context/AppContextProvider/LayoutContextProvider";
import { useSidebarActionsContext } from "@crema/context/AppContextProvider/SidebarContextProvider";
import generateRoutes from "@crema/helpers/RouteGenerator";
import {
  anonymousStructure,
  authorizedStructure,
  publicStructure,
} from "../AppRoutes";
import routesConfig from "../AppRoutes/routeConfig";
import AuthWrapper from "./AuthWrapper";

const AppLayout = () => {
  const { navStyle } = useLayoutContext();

  // TODO: use useAuthUser hooks to get user and token information
  // const { user, isAuthenticated } = useAuthUser()
  const { user, token } = useSelector((state: any) => state.auth);
  const { updateNavStyle } = useLayoutActionsContext();
  const { updateMenuStyle, setSidebarBgImage } = useSidebarActionsContext();
  const AppLayout = Layouts[navStyle];
  const [params] = useUrlSearchParams();
  const generatedRoutes = generateRoutes({
    token,
    userRole: user?.role,
    publicStructure,
    authorizedStructure,
    anonymousStructure,
  });
  const routes = useRoutes(generatedRoutes);

  useEffect(() => {
    if (params.layout) updateNavStyle(params.layout as string);
    if (params.menuStyle) updateMenuStyle(params.menuStyle as string);
    if (params.sidebarImage) setSidebarBgImage(true);
  }, [
    params.layout,
    params.menuStyle,
    params.sidebarImage,
    updateNavStyle,
    updateMenuStyle,
    setSidebarBgImage,
  ]);

  return (
    <>
      {token ? (
        <AppLayout routes={routes} routesConfig={routesConfig} />
      ) : (
        <AuthWrapper>
          <AppContentView routes={routes} />
        </AuthWrapper>
      )}
    </>
  );
};

export default AppLayout;
