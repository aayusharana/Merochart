import { has } from "lodash";
import React from "react";

interface VieweCapitalProps {
  formData: any;
}

const ViewInvestment: React.FC<VieweCapitalProps> = ({ formData }) => {
  
  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong>Investment Sector Type:</strong>
            <span>{formData.investmentSectorType}</span>
          </h4>
        </div>

        

        <div>
          <h4>
            <strong>Amount: </strong>
            <span>{formData.amount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Interest%:</strong>{" "}
            <span>{formData.interestPercentage}</span>
          </h4>
        </div>

       
      </div>
    </div>
  );
};

export default ViewInvestment;
