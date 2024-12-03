
export type FinanceStatusDataType = {
    id: number;
    name: string;
    duration: string;
    value: string;
    percentageChange: number;
    iconImg: string;
    color: string;
    hidePercent?: boolean;
    icon?: any;
  };

  export type IncomeChartDataType = {
    name: string;
    income: number;
    expenses: number;
  };


  export type FinancialType = {
    FinanceStatusData: FinanceStatusDataType[];
    IncomeChartdata: IncomeChartDataType[];
  }