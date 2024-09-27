import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
const Button = React.lazy(() => import('../../../modules/dashboards/Button'));
 
export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/crm',
    element: <CRM />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/button',
    element:<Button/>
  },
];
