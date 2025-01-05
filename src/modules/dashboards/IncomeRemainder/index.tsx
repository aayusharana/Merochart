import AppAnimate from "@crema/components/AppAnimate";
import AppLoader from "@crema/components/AppLoader";
import AppRowContainer from "@crema/components/AppRowContainer";
import { useEffect, useState } from "react";

import Heading from "../../../shared/components/Heading";
import IncomeRemainderPage from "./IncomeRemainderPage";

const IncomeRemainder = () => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(false);
  }, []);
  return (
    <div>
      {loading ? (
        <AppLoader />
      ) : (
        <AppAnimate animation="transition.slideUpIn" delay={500}>
          <AppRowContainer>
            <div className="flex flex-col w-full">
              <Heading title="Income Remainder" />
              <IncomeRemainderPage />
            </div>
          </AppRowContainer>
        </AppAnimate>
      )}
    </div>
  );
};
export default IncomeRemainder;
