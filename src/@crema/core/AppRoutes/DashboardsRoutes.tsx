import React from "react";
import { RoutePermittedRole } from "@crema/constants/AppEnums";
import InvestorOverview from "@/modules/dashboards/InvestorOverview";

const NepseScreneer = React.lazy(
  () => import("@/modules/dashboards/NepseScreneer")
);
const NepseLineChart = React.lazy(() => import("@/modules/dashboards/Market"));
const NepseFloorSheets = React.lazy(
  () => import("@/modules/dashboards/Floorsheet")
);
const BudgetDashboard = React.lazy(
  () => import("@/modules/dashboards/Financial/Budget")
);
const InvestmentSector = React.lazy(
  () => import("@/modules/dashboards/InvestmentSector")
);
const IncomeRemainder = React.lazy(
  () => import("@/modules/dashboards/IncomeRemainder")
);
const IncomeDashboard = React.lazy(
  () => import("@/modules/dashboards/Financial/Income")
);
const FinancialDashboard = React.lazy(
  () => import("@/modules/dashboards/Financial")
);
const PortfolioPage = React.lazy(
  () => import("@/modules/dashboards/Portfolio")
);
const Investor = React.lazy(() => import("@/modules/dashboards/Investor"));
const Capital = React.lazy(() => import("@/modules/dashboards/Capital"));
const Expenses = React.lazy(() => import("@/modules/dashboards/Expenses"));
const ExpensesReminder = React.lazy(
  () => import("@/modules/dashboards/ExpensesReminder")
);
const LiveMarket = React.lazy(
  () => import("@/modules/dashboards/Market/LiveMarket")
);

export const dashboardConfig = [
  {
    permittedRole: RoutePermittedRole.User,
    path: "/portfolio/dashboards",
    element: <PortfolioPage />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/portfolio/capital",
    element: <Capital />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "financial/dashboards",
    element: <FinancialDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/financial/investment-sector",
    element: <InvestmentSector />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "financial/income",
    element: <IncomeDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/financial/income-remainder",
    element: <IncomeRemainder />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/investor/dashboards",
    element: <Investor />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/investor/expenses",
    element: <Expenses />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "investor/expenses-remainder",
    element: <ExpensesReminder />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/screener/dashboards",
    element: <NepseScreneer />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/market",
    element: <NepseLineChart />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/dashboards/floorsheets",
    element: <NepseFloorSheets />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "/screener/budget",
    element: <BudgetDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "financial/dashboards",
    element: <FinancialDashboard />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "dashboards/live-market",
    element: <LiveMarket />,
  },
  {
    permittedRole: RoutePermittedRole.User,
    path: "investor-overview",  
    element: <InvestorOverview />,
  },
];
