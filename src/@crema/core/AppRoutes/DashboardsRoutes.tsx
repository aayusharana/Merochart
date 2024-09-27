import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
const InputField= React.lazy(() => import('../../../modules/dashboards/NormalInput/InputField'));
const Table = React.lazy(() => import('../../../modules/dashboards/Table'));
 
export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/crm',
    element: <CRM />,
  },

  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/normalinput',
    element: <InputField/>,
  },


  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/table',
    element: <Table />,
  },
];
