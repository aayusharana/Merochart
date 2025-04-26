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

const routesConfig = [
  {
    id: "portfolio-dashboards",
    title: "Portfolio",
    messageId: "sidebar.portfolio",
    icon: <RiDashboardFill />,
    url: "/portfolio/dashboards",
    type: "collapse",
    children: [
      {
        id: "capital",
        title: "Capital",
        messageId: "sidebar.capital",
        icon: <GiCapitol />,
        url: "/portfolio/capital",
      },
    ],
  },
  {
    id: "financial-dashboards",
    title: "Financial",
    messageId: "sidebar.financial",
    icon: <RiBankFill />,
    url: "/financial/dashboards",
    type: "collapse",
    children: [
      {
        id: "investmentSector",
        title: "Investment ",
        messageId: "sidebar.app.dashboard.investmentSector",
        icon: <RiBankCardFill />,
        url: "/financial/investment-sector",
      },
      {
        id: "income",
        title: "Income",
        messageId: "sidebar.app.dashboard.Income",
        icon: <RiMoneyDollarCircleFill />,
        url: "/financial/income",
      },
      {
        id: "incomeRemainder",
        title: "Income Remainder",
        messageId: "sidebar.app.dashboard.incomeRemainder",
        icon: <AiFillMoneyCollect />,
        url: "/financial/income-remainder",
      },
    ],
  },

  {
    id: "investor-dashboards",
    title: "Investor",
    messageId: "sidebar.investor",
    icon: <RiMoneyDollarBoxLine />,
    url: "/investor/dashboards",
    type: "collapse",
    children: [
      {
        id: "Expenses",
        title: "Expenses",
        messageId: "sidebar.app.dashboard.Expenses",
        icon: <FaSortAmountUpAlt />,
        url: "/investor/expenses",
      },
      {
        id: "ExpensesReminder",
        title: "Expenses Reminder",
        messageId: "sidebar.app.dashboard.ExpensesReminder",
        icon: <MdOutlineMoney />,
        url: "/investor/expenses-remainder",
      },
    ],
  },
  {
    id: "screener-dashboards",
    title: "Advanced Screener",
    messageId: "sidebar.app.dashboard.advancedscreener",
    icon: <FaSortAmountUpAlt />,
    url: "/screener/dashboards",
    type: "collapse",
    // children: [
    //   {
    //     id: "Budget",
    //     title: "Budget",
    //     messageId: "sidebar.app.dashboard.Budget",
    //     icon: <GiCash />,
    //     url: "/screener/budget",
    //   },
    // ],
  },
];
export default routesConfig;
