export type CurrentInvestorType = {
    id: number;
    firstName: string;
   contactNumber: string;
   investorType: string;
   remarks: string;
   isPrimaryInvestor: boolean;

}
 export type CurrentInvestmentSectorType = {
    id: number;
    name: string;
 }
 
export type InvestmentSectorType ={
    currentInvestors: CurrentInvestorType[];
    currentInvestmentSectors: CurrentInvestmentSectorType[];

}

