import { has } from "lodash";
import React from "react";

interface VieweCapitalProps {
  formData: any;
}

const ViewCapital: React.FC<VieweCapitalProps> = ({ formData }) => {
  console.log("Capital Data in View Page:", formData);

  let hasInterestRate = formData.hasInterestRate;
  if (hasInterestRate === true) {
    hasInterestRate = "Yes";
  } else {
    hasInterestRate = "No";
  }
  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong>Capital Type:</strong>
            <span>{formData.capitalType}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Source: </strong>
            <span>{formData.source}</span>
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
            <strong>Interest Rate:</strong>{" "}
            <span>{hasInterestRate}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remarks:</strong> <span>{formData.remark}</span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default ViewCapital;
