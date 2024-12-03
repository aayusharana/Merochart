import { FinancialType } from "@crema/types/models/dashboards/Financial";


const financialData: FinancialType = {

  FinanceStatusData: [
    {
      id: 1,
      name: "Current Balance",
      duration: "in 30 days",
      value: " 2,00,000",
      percentageChange: 5.9,
      iconImg: "dashboard/user.svg",
      color: "#0A8FDC",
    },
    {
      id: 2,
      name: "Budget status",
      duration: "in 30 days",
      value: "2759.3",
      percentageChange: -4,
      iconImg: "dashboard/deals_hand.svg",
      color: "#F04F47",
    },
    {
      id: 3,
      name: "Upcomming Bills",
      duration: "in 30 days",
      value: "50 Lakhs",
      percentageChange: 7,
      iconImg: "dashboard/campaign.svg",
      color: "#11C15B",
    },
    {
      id: 4,
      name: "Spending Trads",
      duration: " Today",
      value: "Nrs. 40,000",
      percentageChange: 5.9,
      iconImg: "dashboard/wallet_yellow.svg",
      color: "#FF5252",
    },
  ],

  IncomeChartdata: [
    { name: "Week 1", income: 30000, expenses: 2400 },
    { name: "Week 2", income: 3000, expenses: 1398 },
    { name: "Week 3", income: 27000, expenses: 9800 },
    { name: "Week 4", income: 2780, expenses: 3908 },
    { name: "Week 5", income: 10000, expenses: 30080 },
    { name: "Week 6", income: 3600, expenses: 3908 },
    { name: "Week 7", income: 4467, expenses: 557 },
    { name: "Week 8", income: 45656, expenses: 4444 },
    { name: "Week 9", income: 4444, expenses: 6666 },
    { name: "Week 10", income: 4446, expenses: 557 },
  ],
}
export default financialData;