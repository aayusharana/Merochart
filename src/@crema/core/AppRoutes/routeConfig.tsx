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
        id: "table",
        title: "Table",
        messageId: "sidebar.app.dashboard.table",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/table",
      },
    ],
  }, 
];
export default routesConfig;
