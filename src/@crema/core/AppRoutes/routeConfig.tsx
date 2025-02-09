import { AiFillMoneyCollect } from "react-icons/ai";
import { MdOutlineMoney } from "react-icons/md";
import { GiCapitol, GiCash } from "react-icons/gi";
import {
  RiBankCardFill,
  RiBankFill,
  RiDashboardFill,
  RiMoneyDollarBoxLine,
  RiMoneyDollarCircleFill,
} from "react-icons/ri";
import { FaSortAmountUpAlt } from "react-icons/fa";

const router = localStorage.getItem("activeRoute");


const routesConfig = [
  {
    id: "portfolio-dashboards",
    title: "Portfolio",
    messageId: "sidebar.portfolio",
    icon: <RiDashboardFill />,
    url: "/Portfolio/dashboards",
    type: "collapse",
    children: [
      // {
      //   id: "portfolio",
      //   title: "Portfolio",
      //   messageId: "sidebar.portfolio",
      //   icon: <RiDashboardFill />,
      //   url: "/Portfolio/dashboards",
      // },
      {
        id: "capital",
        title: "Capital",
        messageId: "sidebar.capital",
        icon: <GiCapitol />,
        url: "/Portfolio/Capital",
      },
    ],
  },

  {
    id: "financial-dashboards",
    title: "Financial",
    messageId: "sidebar.financial",
    icon: <RiBankFill />,
    url: "/Financial/dashboards",
    type: "collapse",
    children: [
      // {
      //   id: "financial",
      //   title: "Financial",
      //   messageId: "sidebar.app.dashboard.Financial",
      //   icon: <RiBankFill />,
      //   url: "/Financial/dashboards",
      // },
      {
        id: "investmentSector",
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
        url: "/Financial/Income",
      },
      {
        id: "incomeRemainder",
        title: "Income Remainder",
        messageId: "sidebar.app.dashboard.incomeRemainder",
        icon: <AiFillMoneyCollect />,
        url: "/Financial/incomeRemainder",
      },
    ],
  },

  {
    id: "investor-dashboards",
    title: "Investor",
    messageId: "sidebar.investor",
    icon: <RiMoneyDollarBoxLine />,
    url: "/Investor/dashboards",
    type: "collapse",
    children: [
      // {
      //   id: "Investor",
      //   title: "Investor",
      //   messageId: "sidebar.app.dashboard.Investor",
      //   icon: <RiMoneyDollarBoxLine />,
      //   url: "/Investor/dashboards",
      // },
      {
        id: "budget",
        title: "Budget",
        messageId: "sidebar.app.dashboard.Budget",
        icon: <GiCash />,
        url: "/Investor/Budget",
      },
    ],
  },

  {
    id: "technical-dashboards",
    title: "Technical",
    messageId: "sidebar.technical",
    icon: <FaSortAmountUpAlt />,
    url: "/Technical/dashboards/expenses",
    type: "collapse",
    children: [
      // {
      //   id: "Expenses",
      //   title: "Expenses",
      //   messageId: "sidebar.app.dashboard.Expenses",
      //   icon: <FaSortAmountUpAlt />,
      //   url: "/Technical/dashboards/expenses",
      // },

      {
        id: "ExpensesReminder",
        title: "Expenses Reminder",
        messageId: "sidebar.app.dashboard.ExpensesReminder",
        icon: <MdOutlineMoney />,
        url: "/Technical/ExpensesReminder",
      },
    ],
  },
];
export default routesConfig;
