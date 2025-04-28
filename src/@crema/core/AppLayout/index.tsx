import { useEffect } from "react";
import { useUrlSearchParams } from "use-url-search-params";
import AppContentView from "@crema/components/AppContentView";
import generateRoutes from "@crema/helpers/RouteGenerator";
import { Layouts } from "@crema/components/AppLayout";
// import { useAuthUser } from "@crema/hooks/AuthHooks";
import {
  useLayoutActionsContext,
  useLayoutContext,
} from "@crema/context/AppContextProvider/LayoutContextProvider";
import {
  anonymousStructure,
  authorizedStructure,
  publicStructure,
} from "../AppRoutes";
import { useRoutes } from "react-router-dom";
import routesConfig from "../AppRoutes/routeConfig";
import AuthWrapper from "./AuthWrapper";
import { useSidebarActionsContext } from "@crema/context/AppContextProvider/SidebarContextProvider";
import { useSelector } from "react-redux";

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
