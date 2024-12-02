import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";



const InvestmentSector = React.lazy(() => import("../../../modules/dashboards/InvestmentSector"));
const IncomeRemainder = React.lazy(() => import("../../../modules/dashboards/IncomeRemainder"));
const CRM = React.lazy(() => import("../../../modules/dashboards/CRM"));
const Button = React.lazy(() => import("../../../modules/dashboards/Button"));
const CheckBox = React.lazy(() => import("../../../modules/dashboards/CheckBox"));
const DatePicker = React.lazy(() => import("../../../modules/dashboards/DatePicker"));
const RadioButton = React.lazy(() => import("../../../modules/dashboards/RadioButton"));
const Table = React.lazy(() => import("../../../modules/dashboards/Table"));

const Form = React.lazy(() => import('../../../modules/dashboards/Form'));
const InputField= React.lazy(() => import('../../../modules/dashboards/NormalInput')); 
const FormWizard = React.lazy(() => import('../../../modules/dashboards/FormWizard'));
const Navbar = React.lazy(() => import('../../../modules/dashboards/Navbar'));


export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/investmentSector",
    element: <InvestmentSector />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/incomeRemainder",
    element: <IncomeRemainder />,
  },
  
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/crm",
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
    path: "/dashboards/button",
    element: <Button />,
  },

  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/checkbox",
    element: <CheckBox />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/radiobutton",
    element: <RadioButton />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/datepicker",
    element: <DatePicker />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/table",
    element: <Table />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Form',
    element: <Form />,
  },
];
