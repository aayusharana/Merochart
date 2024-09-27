import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
const NormalInput = React.lazy(() => import('../../../modules/dashboards/NormalInput/NormalInput'));
export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/crm',
    element: <CRM />,
  },

  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/normalinput',
    element: <NormalInput/>,
  },


];
