import React from "react";

interface ViewincomeDataPageProps {
  incomeData: any;
  onClose: () => void;
}
const ViewincomeDataPage: React.FC<ViewincomeDataPageProps> = ({
  incomeData,
  onClose,
}) => {
  // console.log("Income Data", incomeData);
  if (!incomeData) {
    return <p>No data to display.</p>; // Fallback message
  }

  console.log("Income Data in View Page:", incomeData); // Debug log

  return (
    <div>
      <div className="grid grid-cols-2 gap-y-4 p-10 py-6">
        {Object.keys(incomeData).map((key) => {
          if (key === "imageUrl" || key === "id") return null; // Skip the image and id keys
          const label = key.replace(/([a-z])([A-Z])/g, "$1 $2");

          return (
            <div key={key} className="flex flex-row gap-x-2">
              <h4 className="font-semibold">{label}:</h4>
              <p>{incomeData[key]}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ViewincomeDataPage;


