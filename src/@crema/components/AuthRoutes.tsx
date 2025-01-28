import React, { ReactNode } from "react";
import AppLoader from "./AppLoader";
// import {useAuthUser} from '@crema/hooks/AuthHooks';
import { useSelector } from "react-redux";

type AuthRoutesProps = {
  children: ReactNode;
};

const AuthRoutes: React.FC<AuthRoutesProps> = ({ children }) => {
  // const {isLoading} = useAuthUser();
  const { isLoading } = useSelector((state: any) => state.auth);
  console.log({ isLoading });
  return isLoading ? <AppLoader /> : <>{children}</>;
};

export default AuthRoutes;
