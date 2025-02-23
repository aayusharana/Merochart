import React, { ReactNode } from 'react';
import { useSelector } from 'react-redux';

import AppLoader from './AppLoader';

type AuthRoutesProps = {
  children: ReactNode;
};

const AuthRoutes: React.FC<AuthRoutesProps> = ({ children }) => {
  const { isLoading } = useSelector((state: any) => state.auth);
  return isLoading ? <AppLoader /> : <>{children}</>;

};

export default AuthRoutes;
