export type SectorType = {
  id: number;
  name: string;
  symbol: string;
};

export type CompanyType = {
  id: number;
  is_tradeable: boolean;
  name: string;
  symbol: string;
  sector: SectorType;
  type: number;
  listed_shares: number;
  logo: string;
};

export type CompositionDataType = {
  label: string;
  value: number;
};

export type NepseDataType = {
  close: number;
  difference: number;
  percent_change: number;
  turnover: number;
  symbol: string;
  stock: CompanyType;
  timestamp: string;
  volume: number;
  buyer: number;
  seller: number;
  transaction: number;
};

export type InvestorType = {
  id: number;
  first_name: string;
  investor_type: string;
  is_primary: boolean;
};

export type PortfolioDataType = {
  investment: number;
  unrealized_gain: number;
  realized_gain: number;
  transaction_date: string;
  id: number;
  stock: string;
  quantity: number;
  price: number;
  remarks?: string | null;
  wacc: number;
  sebon_commission: number;
  dp_charge: number;
  total: number;
  investor: number;
  stockId: number;
  shareholder: number | null;
  buyDataAD: string;
  buyDataBS: string;
  date: string;
  transaction_type: string;
  stock__symbol: string;
};

export interface Stock {
  id: number;
  name: string;
  symbol: string;
  close?: number;
  open?: number;
  high?: number;
  low?: number;
  percent_change?: number;
  volume?: number;
  difference?: number;
  is_tradeable?: boolean;
  sector?: string;
  stock?: {
    id: number;
    name: string;
    symbol: string;
    logo?: string;
   
  };
}
