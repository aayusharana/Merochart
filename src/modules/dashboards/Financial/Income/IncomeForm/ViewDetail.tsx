import InputField from "@components/ReusableInputs/InputFieldProps";
import React, { useState, useEffect } from "react";

interface ViewincomeDataPageProps {
  incomeData: any;

}

const ViewincomeDataPage: React.FC<ViewincomeDataPageProps> = ({
  incomeData,
 
}) => {
  const [profile, setProfile] = useState<string | null>(null);

  useEffect(() => {
    if (incomeData?.file) {
      const reader = new FileReader();
      reader.readAsDataURL(incomeData.file);

      reader.onload = () => {
        const result = reader.result as string;
        setProfile(result);
      };
    } else {
      setProfile(null);
    }
  }, [incomeData]);

  if (!incomeData) {
    return <p>No data to display.</p>;
  }

  console.log("Income Data in View Page:", incomeData);

  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong> Income Title:</strong>{" "}
            <span>{incomeData.incomeTitle}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Income Account: </strong>
            <span>{incomeData.incomeAccount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong> Income Category: </strong>
            <span>{incomeData.incomeCategory}</span>
          </h4>
        </div>
        <div>
          <h4>
            <strong>Income Amount:</strong>{" "}
            <span>{incomeData.incomeAmount}</span>
          </h4>
        </div>
        <div>
          <h4>
            <strong> Received(A.D):</strong> <span>{incomeData.adDate}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Received(B.S):</strong> <span>{incomeData.bsDate}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Investor Type:</strong>{" "}
            <span>{incomeData.chooseInvestors}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payment Method:</strong>{" "}
            <span>{incomeData.paymentMethod}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payee Name:</strong> <span>{incomeData.payeeName}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remarks:</strong> <span>{incomeData.remarks}</span>
          </h4>
        </div>

        <div>
          <h4 className="flex items-center space-x-2">
            <strong>Attachments:</strong>
            {profile ? (
              <img src={profile} alt="file" className="h-16 w-16 rounded-md" />
            ) : (
              <span>No attachments provided</span>
            )}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default ViewincomeDataPage;
