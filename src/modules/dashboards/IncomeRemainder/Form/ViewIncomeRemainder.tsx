import React, { useState, useEffect } from "react";

interface ViewincomeDataPageProps {
  incomeRemainderData: any;
 
}

const ViewincomeRemainderPage: React.FC<ViewincomeDataPageProps> = ({
  incomeRemainderData,
 
}) => {
  const [profile, setProfile] = useState<string | null>(null);

  useEffect(() => {
    if (incomeRemainderData?.file) {
      const reader = new FileReader();
      reader.readAsDataURL(incomeRemainderData.file);

      reader.onload = () => {
        const result = reader.result as string;
        setProfile(result);
      };
    } else {
      setProfile(null); 
    }
  }, [incomeRemainderData]);

  if (!incomeRemainderData) {
    return <p>No data to display.</p>;
  }

  console.log("Income Remainder Data in View Page:", incomeRemainderData);

  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong>Income Title:</strong>{" "}
            <span>{incomeRemainderData.incomeTitle}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Income Account: </strong>
            <span>{incomeRemainderData.incomeAccount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Income Category: </strong>
            <span>{incomeRemainderData.incomeCategory}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Income Amount:</strong>{" "}
            <span>{incomeRemainderData.incomeAmount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (AD):</strong>{" "}
            <span>{incomeRemainderData.dateReceivedAD}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (BS):</strong>{" "}
            <span>{incomeRemainderData.dateReceivedBS}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payment Method:</strong>{" "}
            <span>{incomeRemainderData.paymentMethod}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payee Name:</strong>{" "}
            <span>{incomeRemainderData.payeeName}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remainder Date:</strong>{" "}
            <span>{incomeRemainderData.dateRemainderAD}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Income Frequency:</strong>{" "}
            <span>{incomeRemainderData.incomeFrequency}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Interest Rate:</strong>{" "}
            <span>{incomeRemainderData.interestRate}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remarks:</strong>{" "}
            <span>{incomeRemainderData.remarks}</span>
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

export default ViewincomeRemainderPage;
