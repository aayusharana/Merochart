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
        id: "crm",
        title: "CRM",
        messageId: "sidebar.app.dashboard.crm",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/crm",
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
        url: "/dashboards/Table",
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
