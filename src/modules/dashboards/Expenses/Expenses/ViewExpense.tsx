import React, { useState, useEffect } from "react";

interface ViewexpenseDataPageProps {
  expenseData: any;
 
}

const ViewExpensePage: React.FC<ViewexpenseDataPageProps> = ({
  expenseData,
 
}) => {
  const [profile, setProfile] = useState<string | null>(null);

  useEffect(() => {
    if (expenseData?.file) {
      const reader = new FileReader();
      reader.readAsDataURL(expenseData.file);

      reader.onload = () => {
        const result = reader.result as string;
        setProfile(result);
      };
    } else {
      setProfile(null); 
    }
  }, [expenseData]);

  if (!expenseData) {
    return <p>No data to display.</p>;
  }

  console.log("Expense Remainder Data in View Page:", expenseData);

  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        <div>
          <h4>
            <strong>Expense Title:</strong>{" "}
            <span>{expenseData.expenseTitle}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Account: </strong>
            <span>{expenseData.expenseAccount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Category: </strong>
            <span>{expenseData.expenseCategory}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Expense Amount:</strong>{" "}
            <span>{expenseData.expenseAmount}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (AD):</strong>{" "}
            <span>{expenseData.dateReceivedAD}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Date Received (BS):</strong>{" "}
            <span>{expenseData.dateReceivedBS}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payment Method:</strong>{" "}
            <span>{expenseData.paymentMethod}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Payee Name:</strong>{" "}
            <span>{expenseData.payeeName}</span>
          </h4>
        </div>

        <div>
          <h4>
            <strong>Remainder Date:</strong>{" "}
            <span>{expenseData.dateRemainderAD}</span>
          </h4>
        </div>

      <div>
          <h4>
            <strong>Remarks:</strong>{" "}
            <span>{expenseData.remarks}</span>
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

export default ViewExpensePage;
