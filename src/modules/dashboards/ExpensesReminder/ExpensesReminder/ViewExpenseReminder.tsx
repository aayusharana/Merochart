import React, { useState, useEffect } from "react";

interface ViewexpenseDataPageProps {
  expenseRemainderData: any;
 
}

const ViewExpenseRemainderPage: React.FC<ViewexpenseDataPageProps> = ({
  expenseRemainderData,
 
}) => {
  const [profile, setProfile] = useState<string | null>(null);

  useEffect(() => {
    if (expenseRemainderData?.file) {
      const reader = new FileReader();
      reader.readAsDataURL(expenseRemainderData.file);

      reader.onload = () => {
        const result = reader.result as string;
        setProfile(result);
      };
    } else {
      setProfile(null); 
    }
  }, [expenseRemainderData]);

  if (!expenseRemainderData) {
    return <p>No data to display.</p>;
  }

  console.log("Expense Remainder Data in View Page:", expenseRemainderData);

  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong>Expense Title:</strong>{" "}
            <span>{expenseRemainderData.expenseTitle}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Account: </strong>
            <span>{expenseRemainderData.expenseAccount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Category: </strong>
            <span>{expenseRemainderData.expenseCategory}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Amount:</strong>{" "}
            <span>{expenseRemainderData.expenseAmount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (AD):</strong>{" "}
            <span>{expenseRemainderData.dateReceivedAD}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (BS):</strong>{" "}
            <span>{expenseRemainderData.dateReceivedBS}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payment Method:</strong>{" "}
            <span>{expenseRemainderData.paymentMethod}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payee Name:</strong>{" "}
            <span>{expenseRemainderData.payeeName}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remainder Date:</strong>{" "}
            <span>{expenseRemainderData.dateRemainderAD}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Frequency:</strong>{" "}
            <span>{expenseRemainderData.expenseFrequency}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Interest Rate:</strong>{" "}
            <span>{expenseRemainderData.interestRate}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remarks:</strong>{" "}
            <span>{expenseRemainderData.remarks}</span>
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

export default ViewExpenseRemainderPage;
