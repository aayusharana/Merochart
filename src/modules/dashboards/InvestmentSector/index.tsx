import AppLoader from "@crema/components/AppLoader";
import AppAnimate from "@crema/components/AppAnimate";
import AppRowContainer from "@crema/components/AppRowContainer";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import { CurrentInvestmentSectorType } from "@crema/types/models/dashboards/InvestmentSector";
import InvestmentSectorCard from "./InvestmentSectorCard";
import Transaction from "./Transactions";
import AppCard from "@crema/components/AppCard";
import { Spin } from "antd";
import ScriptHistory from "../Portfolio/ScriptHistory";

const InvestmentSector = () => {
  <Spin delay={2000} />;
  // Fetching data using the custom hook
  const [{ apiData: loading }] =
    useGetDataApi<CurrentInvestmentSectorType>("/dashboard/crm");

  return (
    <div>
      {/* {loading ? (
        // Show loader while fetching data
        <AppLoader />
      ) : ( */}
      {/* // Animate components after data is loaded */}
      {/* <AppAnimate animation="transition.slideUpIn"> */}
      <AppRowContainer>
        <div className="flex flex-col w-full">
          <InvestmentSectorCard />

          {/* <Col xs={20} lg={12} >
                <AppCard  className="flex justify-center h-[500px]">
                <Investor />
              </AppCard>
                </Col>
             */}

          <AppCard className="  h-full mb-2 ">
            <Transaction />
            <ScriptHistory />
          </AppCard>
        </div>
      </AppRowContainer>
      {/* </AppAnimate> */}
      {/* )} */}
    </div>
  );
};

export default InvestmentSector;
