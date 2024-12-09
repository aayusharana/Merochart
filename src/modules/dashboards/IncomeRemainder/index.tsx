import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppRowContainer from "@crema/components/AppRowContainer";
import { useEffect, useState } from "react";
import IncomeRemainderPage from "./IncomeRemainderPage";
import Heading from "../../../shared/components/Heading";


const IncomeRemainder = () => {
    // const[{apiData:crmData,loading}]=
    // useGetDataApi<CurrentInvestmentSectorType>("/dashboard/crm");
    const[loading,setLoading]=useState(true);
    useEffect(()=>{
        setLoading(false);
    },[]); 
    return (
        <div>
            {loading ? (
                // Show loader while fetching data
                <AppLoader />
            ) : (
                // Animate components after data is loaded
                <AppAnimate animation="transition.slideUpIn" delay={500}>
                    <AppRowContainer>
                        <div className="flex flex-col w-full">
                            <Heading title="Income Remainder" />
                        <IncomeRemainderPage/>
                        </div>
                   
                       
                   
                        
                    </AppRowContainer>
                </AppAnimate>
            )}
        </div>
    );  
};
export default IncomeRemainder
