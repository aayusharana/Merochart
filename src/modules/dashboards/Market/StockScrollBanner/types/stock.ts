export interface StockItem {
  stock: {
    id: number;
    symbol: string;
    name: string;
    logo?: string;
  };
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  percent_change: number;
}

