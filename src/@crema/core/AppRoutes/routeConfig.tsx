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

const router = localStorage.getItem("activeRoute");


const routesConfig = [
  {
    id: "dashboards",
    title: "Application",
    messageId: "sidebar.application",
    type: "group",
    children: [
      ...(router === "Portfolio"
        ? [
          {
            id: "portfolio",
            title: "Portfolio",
            messageId: "sidebar.app.dashboard.Portfolio",
            icon: <RiDashboardFill />,
            url: "Portfolio/dashboards",
          },
          {
            id: "Capital",
            title: "Capital",
            messageId: "sidebar.app.dashboard.Capital",
            icon: <GiCapitol />,
            url: "/Portfolio/capital",
          },
        ]
        : router === "Financial"
          ? [
            {
              id: "financial",
              title: "Financial",
              messageId: "sidebar.app.dashboard.Financial",
              icon: <RiBankFill />,
              url: "Financial/dashboards",
            },
            {
              id: "InvestmentSector",
              title: "Investment Sector",
              messageId: "sidebar.app.dashboard.investmentSector",
              icon: <RiBankCardFill />,
              url: "/Financial/investmentSector",
            },
            {
              id: "income",
              title: "Income",
              messageId: "sidebar.app.dashboard.Income",
              icon: <RiMoneyDollarCircleFill />,
              url: "Financial/income",
            },
            {
              id: "IncomeRemainder",
              title: "Income Remainder",
              messageId: "sidebar.app.dashboard.incomeRemainder",
              icon: <AiFillMoneyCollect />,
              url: "/Financial/incomeRemainder",
            },
          ]
          : router === "Investor"
            ? [
              {
                id: "Investor",
                title: "Investor",
                messageId: "sidebar.app.dashboard.Investor",
                icon: <RiMoneyDollarBoxLine />,
                url: "/Investor/dashboards",
              },
              {
                id: "budget",
                title: "Budget",
                messageId: "sidebar.app.dashboard.Budget",
                icon: <GiCash />,
                url: "/Investor/budget",
              },
            ]
            : router === "Technical"
              ? [
                {
                  id: "Expenses",
                  title: "Expenses",
                  messageId: "sidebar.app.dashboard.Expenses",
                  icon: <FaSortAmountUpAlt />,
                  url: "/Technical/dashboards/expenses",
                },

                {
                  id: "ExpensesReminder",
                  title: "Expenses Reminder",
                  messageId: "sidebar.app.dashboard.ExpensesReminder",
                  icon: <MdOutlineMoney />,
                  url: "/Technical/expensesReminder",
                },
                {
                  id: "new",
                  title: "New",
                  messageId: "sidebar.app.dashboard.New",
                  icon: <RiBankFill />,
                  url: "Technical/new",
                },
              ]
              : [
                {
                  id: "portfolio",
                  title: "Portfolio",
                  messageId: "sidebar.app.dashboard.Portfolio",
                  icon: <RiDashboardFill />,
                  url: "Portfolio/dashboards",
                },
                {
                  id: "InvestmentSector",
                  title: "Investment Sector",
                  messageId: "sidebar.app.dashboard.investmentSector",
                  icon: <RiBankCardFill />,
                  url: "/Financial/investmentSector",
                },
                {
                  id: "Investor",
                  title: "Investor",
                  messageId: "sidebar.app.dashboard.Investor",
                  icon: <RiMoneyDollarBoxLine />,
                  url: "/Investor/dashboards",
                },
                {
                  id: "income",
                  title: "Income",
                  messageId: "sidebar.app.dashboard.Income",
                  icon: <RiMoneyDollarCircleFill />,
                  url: "Financial/income",
                },
                {
                  id: "IncomeRemainder",
                  title: "Income Remainder",
                  messageId: "sidebar.app.dashboard.incomeRemainder",
                  icon: <AiFillMoneyCollect />,
                  url: "/Financial/incomeRemainder",
                },
                {
                  id: "advancedscreener",
                  title: "AdvancedScreener",
                  messageId: "sidebar.app.dashboard.AdvancedScreener",
                  icon: <RiDashboardFill />,
                  url: "advancedscreener/dashboards",
                },
                {
                  id: "nepsescreneer",
                  title: "nepsescreneer",
                  messageId: "sidebar.app.dashboard.nepsescreneer",
                  icon: <RiDashboardFill />,
                  url: "nepsescreneer/dashboards",
                },
                {
                  id: "expenses",
                  title: "Expenses",
                  messageId: "sidebar.app.dashboard.Expenses",
                  icon: <FaSortAmountUpAlt />,
                  url: "/Technical/dashboards/expenses",
                },

                {
                  id: "ExpensesReminder",
                  title: "Expenses Reminder",
                  messageId: "sidebar.app.dashboard.ExpensesReminder",
                  icon: <MdOutlineMoney />,
                  url: "/Technical/expensesReminder",
                },

                {
                  id: "Capital",
                  title: "Capital",
                  messageId: "sidebar.app.dashboard.Capital",
                  icon: <GiCapitol />,
                  url: "/Portfolio/capital",
                },

                {
                  id: "budget",
                  title: "Budget",
                  messageId: "sidebar.app.dashboard.Budget",
                  icon: <GiCash />,
                  url: "Financial/budget",
                },

                {
                  id: "financial",
                  title: "Financial",
                  messageId: "sidebar.app.dashboard.Financial",
                  icon: <RiBankFill />,
                  url: "Financial/dashboards",
                },
                {
                  id: "new",
                  title: "New",
                  messageId: "sidebar.app.dashboard.New",
                  icon: <RiBankFill />,
                  url: "New/dashboards",
                },
              ]),
    ],
  },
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
        title: "Normal Input",
        messageId: "sidebar.app.dashboard.normalinput",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/normalinput",
      },

      {
        id: "radiobutton",
        title: "Radio Button",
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
        title: "Form Wizard",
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
        title: "Reusable Inputs",
        messageId: "sidebar.app.dashboard.ReusableInputs",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/ReusableInputs",
      },
      {
        id: "ReusableDropDown",
        title: "ReusableDropDown",
        messageId: "sidebar.app.dashboard.ReusableDropDown",
        icon: <RiCustomerService2Line />,
        url: "/dashboards/ReusableDropDown",
      },
    ],
  },
];
export default routesConfig;
