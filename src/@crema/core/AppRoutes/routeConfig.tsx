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
        id: "button",
        title: "Button",
        messageId: "sidebar.app.dashboard.button",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/button",
      },
    ],
  }, 
];
export default routesConfig;
