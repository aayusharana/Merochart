import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const Form = React.lazy(() => import('../../../modules/dashboards/Form'));

const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
const Table = React.lazy(() => import('../../../modules/dashboards/Table'));
 
export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/crm',
    element: <CRM />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/table',
    element: <Table />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Form',
    element: <Form />,
  },
];
