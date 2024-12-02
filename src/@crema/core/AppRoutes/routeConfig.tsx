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
        id: "NormalInput",
        title: "NormalInput",
        messageId: "sidebar.app.dashboard.",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/NormalInput",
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
        id: "table",
        title: "Table",
        messageId: "sidebar.app.dashboard.form",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/Form",
      },
    ],
  }, 
];
export default routesConfig;
