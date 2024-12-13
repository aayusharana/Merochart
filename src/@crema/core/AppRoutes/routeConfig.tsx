import { AiFillMoneyCollect } from "react-icons/ai";
import { TbLayoutNavbarExpand } from "react-icons/tb";
import { MdOutlineMoney } from "react-icons/md";
import { GiCapitol, GiCash } from "react-icons/gi";
import {
  RiBankCardFill,
  RiBankFill,
  RiCustomerService2Line,
  RiDashboardFill,
  RiMoneyDollarBoxLine,
  RiMoneyDollarCircleFill,
} from "react-icons/ri";
import { FaSortAmountUpAlt } from "react-icons/fa";

const routesConfig = [
  {
    id: "dashboards",
    title: "Application",
    messageId: "sidebar.application",
    type: "group",
    children: [
      {
        id: "portfolio",
        title: "Portfolio",
        messageId: "sidebar.app.dashboard.Portfolio",
        icon: <RiDashboardFill />,
        url: "Portfolio/dashboards",
        
        
      },
      {
        id: "InvestmentSector",
        title: "InvestmentSector",
        messageId: "sidebar.app.dashboard.investmentSector",
        icon: <RiBankCardFill />,
        url: "/dashboards/investmentSector",
      },

      {
        id: "Investor",
        title: "Investor",
        messageId: "sidebar.app.dashboard.Investor",
        icon: <RiMoneyDollarBoxLine />,
        url: "/dashboards/Investor",
      },
      {
        id: "income",
        title: "Income",
        messageId: "sidebar.app.dashboard.Income",
        icon: <RiMoneyDollarCircleFill />,
        url: "Financial/Income",
      },
      {
        id: "IncomeRemainder",
        title: "IncomeRemainder",
        messageId: "sidebar.app.dashboard.incomeRemainder",
        icon: <AiFillMoneyCollect />,
        url: "/dashboards/incomeRemainder",
      },

      {
        id: "Expenses",
        title: "Expenses",
        messageId: "sidebar.app.dashboard.Expenses",
        icon: <FaSortAmountUpAlt />,
        url: "/dashboards/Expenses",
      },

      {
        id: "ExpensesReminder",
        title: "ExpensesReminder",
        messageId: "sidebar.app.dashboard.ExpensesReminder",
        icon: <MdOutlineMoney />,
        url: "/dashboards/ExpensesReminder",
      },

      {
        id: "Capital",
        title: "Capital",
        messageId: "sidebar.app.dashboard.Capital",
        icon: <GiCapitol />,
        url: "/dashboards/Capital",
      },

      {
        id: "budget",
        title: "Budget",
        messageId: "sidebar.app.dashboard.Budget",
        icon: <GiCash />,
        url: "Financial/Budget",
      },

      {
        id: "financial",
        title: "Financial",
        messageId: "sidebar.app.dashboard.Financial",
        icon: <RiBankFill />,
        url: "Financial/dashboards",
      },
    ],
  },
  // {
  //   id: "crm",
  //   title: "CRM",
  //   messageId: "sidebar.app.dashboard.crm",
  //   icon: <RiCustomerService2Line />,
  //   url: "/dashboards/crm",
  // },

  {
    id: "dashboards",
    title: "Components",
    messageId: "sidebar.components",
    type: "group",
    children: [
      {
        id: "button",
        title: "Button",
        messageId: "sidebar.app.dashboard.button",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/button",
      },

      {
        id: "Navbar",
        title: "Navbar",
        messageId: "sidebar.app.dashboard.Navbar",
        icon: <TbLayoutNavbarExpand />,
        url: "/dashboards/Navbar",
      },

      {
        id: "checkbox",
        title: "CheckBox",
        messageId: "sidebar.app.dashboard.checkbox",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/checkbox",
      },
      {
        id: "normalInput",
        title: "NormalInput",
        messageId: "sidebar.app.dashboard.normalinput",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/normalinput",
      },

      {
        id: "radiobutton",
        title: "RadioButton",
        messageId: "sidebar.app.dashboard.radiobutton",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/radiobutton",
      },
      {
        id: "datepicker",
        title: "DatePicker",
        messageId: "sidebar.app.dashboard.datepicker",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/datepicker",
      },

      {
        id: "FormWizard",
        title: "FormWizard",
        messageId: "sidebar.app.dashboard.FormWizard",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/FormWizard",
      },
      {
        id: "table",
        title: "Table",
        messageId: "sidebar.app.dashboard.table",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/table",
      },
      {
        id: "form",
        title: "Table",
        messageId: "sidebar.app.dashboard.form",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Form",
      },
      {
        id: "ReusableInputs",
        title: "ReusableInputs",
        messageId: "sidebar.app.dashboard.ReusableInputs",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/ReusableInputs",
      },
    ],
  },
];
export default routesConfig;
