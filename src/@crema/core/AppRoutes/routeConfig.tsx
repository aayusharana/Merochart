import { 
  RiCustomerService2Line,  
} from "react-icons/ri"; 

const routesConfig = [
  {
    id: "dashboards",
    title: "Application",
    messageId: "sidebar.application",
    type: "group",
    children: [ 
      {
        id: "InvestmentSector",
        title: "InvestmentSector",
        messageId: "sidebar.app.dashboard.investmentSector",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/investmentSector",
      },
      {
        id: "IncomeRemainder",
        title: "IncomeRemainder",
        messageId: "sidebar.app.dashboard.incomeRemainder",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/incomeRemainder",
      },
      {
        id: "portfolio",
        title: "Portfolio",
        messageId: "sidebar.app.dashboard.Portfolio",
        icon: <RiCustomerService2Line />,
        url: "Portfolio/dashboards",
      },
      {
        id: "financial",
        title: "Financial",
        messageId: "sidebar.app.dashboard.Financial",
        icon: <RiCustomerService2Line />,
        url: "Financial/dashboards",
      },
      {
        id: "income",
        title: "Income",
        messageId: "sidebar.app.dashboard.Income",
        icon: <RiCustomerService2Line />,
        url: "Financial/Income",
      },
      {
        id: "expenses",
        title: "Expenses",
        messageId: "sidebar.app.dashboard.Expenses",
        icon: <RiCustomerService2Line />,
        url: "Financial/Expenses",
      },
      {
        id: "budget",
        title: "Budget",
        messageId: "sidebar.app.dashboard.Budget",
        icon: <RiCustomerService2Line />,
        url: "Financial/Budget",
      },
      {
        id: "crm",
        title: "CRM",
        messageId: "sidebar.app.dashboard.crm",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/crm",
      },
      {
        id: "button",
        title: "Button",
        messageId: "sidebar.app.dashboard.button",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/button",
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
        id: "Investor",
        title: "Investor",
        messageId: "sidebar.app.dashboard.Investor",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Investor",
      },
      {
        id: "Capital",
        title: "Capital",
        messageId: "sidebar.app.dashboard.Capital",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Capital",
      },
      {
        id: "Expenses",
        title: "Expenses",
        messageId: "sidebar.app.dashboard.Expenses",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Expenses",
      },
      {
        id: "ExpensesReminder",
        title: "ExpensesReminder",
        messageId: "sidebar.app.dashboard.ExpensesReminder",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/ExpensesReminder",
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
        id: "Navbar",
        title: "Navbar",
        messageId: "sidebar.app.dashboard.Navbar",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Navbar",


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
