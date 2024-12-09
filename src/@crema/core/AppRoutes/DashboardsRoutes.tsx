import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";

const InvestmentSector = React.lazy(() => import("../../../modules/dashboards/InvestmentSector"));
const IncomeRemainder = React.lazy(() => import("../../../modules/dashboards/IncomeRemainder"));
const IncomeDashboard = React.lazy(() => import('../../../modules/dashboards/Financial/Income'));
const BudgetDashboard = React.lazy(() => import('../../../modules/dashboards/Financial/Budget'));
const ExpensesDashboard = React.lazy(() => import('../../../modules/dashboards/Financial/Expenses'));
const FinancialDashboard = React.lazy(() => import('../../../modules/dashboards/Financial'));
const PortfolioPage = React.lazy(() => import('../../../modules/dashboards/Portfolio'));
const CRM = React.lazy(() => import("../../../modules/dashboards/CRM"));
const Button = React.lazy(() => import("../../../modules/dashboards/Button"));
const CheckBox = React.lazy(() => import("../../../modules/dashboards/CheckBox"));
const DatePicker = React.lazy(() => import("../../../modules/dashboards/DatePicker"));
const RadioButton = React.lazy(() => import("../../../modules/dashboards/RadioButton"));
const Table = React.lazy(() => import("../../../modules/dashboards/Table"));

const Form = React.lazy(() => import('../../../modules/dashboards/Form'));
const InputField = React.lazy(() => import('../../../modules/dashboards/NormalInput'));
const FormWizard = React.lazy(() => import('../../../modules/dashboards/FormWizard'));
const Navbar = React.lazy(() => import('../../../modules/dashboards/Navbar'));
const Investor = React.lazy(() => import('../../../modules/dashboards/Investor'));
const Capital = React.lazy(() => import('../../../modules/dashboards/Capital'));
const Expenses = React.lazy(() => import('../../../modules/dashboards/Expenses'));
const ExpensesReminder = React.lazy(() => import('../../../modules/dashboards/ExpensesReminder'));
const Inputs = React.lazy(() => import('../../../modules/dashboards/ReusableInputs/Inputs'));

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
    path: 'Portfolio/dashboards',
    element: <PortfolioPage />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: 'Financial/dashboards',
    element: <FinancialDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: 'Financial/Income',
    element: <IncomeDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: 'Financial/Expenses',
    element: <ExpensesDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: 'Financial/Budget',
    element: <BudgetDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/crm",
    element: <CRM />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Normalinputfield',
    element: <InputField/>
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/normalinput',
    element: <InputField />,
  },

  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Navbar',
    element: <Navbar />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Investor',
    element: <Investor/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Capital',
    element: <Capital/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/Expenses',
    element: <Expenses/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/ExpensesReminder',
    element: <ExpensesReminder/>,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/FormWizard',
    element: <FormWizard />,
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
  {
    permittedRole: RoutePermittedRole.User,
    path: '/dashboards/ReusableInputs',
    element: <Inputs/>,
  },

];
