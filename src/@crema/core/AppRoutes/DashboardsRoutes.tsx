import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
 
export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/crm',
    element: <CRM />,
  },
];
