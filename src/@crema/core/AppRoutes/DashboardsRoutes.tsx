import React from 'react';
import {RoutePermittedRole} from '@crema/constants/AppEnums';

const Form = React.lazy(() => import('../../../modules/dashboards/Form'));
const CRM = React.lazy(() => import('../../../modules/dashboards/CRM'));
const InputField= React.lazy(() => import('../../../modules/dashboards/NormalInput'));
const Table = React.lazy(() => import('../../../modules/dashboards/Table'));
const FormWizard = React.lazy(() => import('../../../modules/dashboards/FormWizard'));
const Navbar = React.lazy(() => import('../../../modules/dashboards/Navbar'));

// this is test new 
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
    path: '/dashboards/Navbar',
    element: <Navbar/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/FormWizard',
    element: <FormWizard/>,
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
