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
              url: "/Portfolio/Capital",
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
                url: "Financial/Income",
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
                  url: "/Investor/Budget",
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
                    url: "/Technical/ExpensesReminder",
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
                    url: "Financial/Income",
                  },
                  {
                    id: "IncomeRemainder",
                    title: "Income Remainder",
                    messageId: "sidebar.app.dashboard.incomeRemainder",
                    icon: <AiFillMoneyCollect />,
                    url: "/Financial/incomeRemainder",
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
                    url: "/Technical/ExpensesReminder",
                  },

                  {
                    id: "Capital",
                    title: "Capital",
                    messageId: "sidebar.app.dashboard.Capital",
                    icon: <GiCapitol />,
                    url: "/Portfolio/Capital",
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
                ]),
    ],
  },

 
];
export default routesConfig;
