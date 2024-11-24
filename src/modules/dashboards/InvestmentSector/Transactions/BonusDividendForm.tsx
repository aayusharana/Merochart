
import Buttons from '../../../../shared/components/Button';
import { Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { FaSave } from 'react-icons/fa';

interface BonusDividendData {
  shareholder: string;
  receivedDate: string;
  company: string;
  bonusShareQuantity: string;
}

const BonusDividendForm = () => {
  const [bonusDividendData, setBonusDividendData] = useState<BonusDividendData>({
    shareholder: '',
    receivedDate: '',
    company: '',
    bonusShareQuantity: '',
  });

  // Handle input field changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setBonusDividendData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle Select field changes
  const handleCompanyChange = (value: string) => {
    setBonusDividendData((prevData) => ({
      ...prevData,
      company: value,
    }));
  };

  // Handle date changes
  const handleDateChange = (date: Dayjs | null) => {
    setBonusDividendData((prevData) => ({
      ...prevData,
      receivedDate: date ? date.format('YYYY-MM-DD') : '',
    }));
  };

  // Handle form submission
  const handleSubmit = () => {
    console.log(bonusDividendData);
  };

  return (
    <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
      <div className="grid grid-cols-4 gap-2 ">
        {/* Shareholder Field */}
        <div className="flex flex-col">
          <label className="font-medium">Shareholder</label>
          <Input
            name="shareholder"
            type="text"
            value={bonusDividendData.shareholder}
            readOnly
           
            placeholder="Shareholder Name"
            required
          />
        </div>

        {/* Company Field */}
        <div className="flex flex-col">
          <label className="font-medium">Company</label>
          <Select
            value={bonusDividendData.company}
            onChange={handleCompanyChange}
            placeholder="Select Company"
            
          >
            <Select.Option value="jbbl">JBBL</Select.Option>
            <Select.Option value="nefra">NEFRA</Select.Option>
            <Select.Option value="hrl">HRL</Select.Option>
            <Select.Option value="ubsl">UBSL</Select.Option>
            <Select.Option value="nfs">NFS</Select.Option>
          </Select>
        </div>

        {/* Received Date Field */}
        <div className="flex flex-col">
          <label className="font-medium">Received Date</label>
          <DatePickers
            pickerType="date"
          
            value={bonusDividendData.receivedDate ? dayjs(bonusDividendData.receivedDate) : null}
            onChange={handleDateChange}
            placeholder="Select Date"
          />
        </div>

        {/* Bonus Share Quantity Field */}
        <div className="flex flex-col">
          <label className="font-medium">Bonus Share Quantity (Units)</label>
          <Input
            name="bonusShareQuantity"
            type="number"
            value={bonusDividendData.bonusShareQuantity}
            onChange={handleInputChange}
            placeholder="Enter Quantity"
            
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end p-4 m-2">
        <Buttons
          color="success"
          label="Save Bonus Dividend"
          icon={<FaSave />}
          onClick={handleSubmit}
          className="bg-green-600 text-white p-2 rounded"
        />
      </div>
    </div>
  );
};

export default BonusDividendForm;

// import Buttons from "../Button";
// import { Input, Select } from "antd";
// import DatePickers from "../DatePicker/DateRange";
// import { useState } from "react";
// import dayjs, { Dayjs } from "dayjs";
// import { FaSave } from "react-icons/fa";
// import Toaster from "../Toaster"; // Import Toaster component

// interface BonusDividendData {
//   shareholder: string;
//   receivedDate: string;
//   company: string;
//   bonusShareQuantity: string;
// }

// const BonusDividendForm = () => {
//   const [bonusDividendData, setBonusDividendData] = useState<BonusDividendData>({
//     shareholder: "",
//     receivedDate: "",
//     company: "",
//     bonusShareQuantity: "",
//   });

//   const [showToaster, setShowToaster] = useState<boolean>(false);
//   const [toasterType, setToasterType] = useState<"success" | "error">("success");
//   const [toasterMessage, setToasterMessage] = useState<string>("");
//   const [toasterDescription, setToasterDescription] = useState<string>("");

//   // Handle input field changes
//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   // Handle Select field changes
//   const handleCompanyChange = (value: string) => {
//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       company: value,
//     }));
//   };

//   // Handle date changes
//   const handleDateChange = (date: Dayjs | null) => {
//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       receivedDate: date ? date.format("YYYY-MM-DD") : "",
//     }));
//   };

//   // Handle form submission
//   const handleSubmit = () => {
//     const { shareholder, receivedDate, company, bonusShareQuantity } = bonusDividendData;

//     if (shareholder && receivedDate && company && bonusShareQuantity) {
//       console.log("Bonus Dividend Data Saved:", bonusDividendData);

//       // Show success toaster
//       setToasterType("success");
//       setToasterMessage("Success!");
//       setToasterDescription("Bonus dividend data saved successfully!");
//       setShowToaster(true);

//       // Hide toaster and reset form after delay
//       setTimeout(() => {
//         setBonusDividendData({
//           shareholder: "",
//           receivedDate: "",
//           company: "",
//           bonusShareQuantity: "",
//         });
//         setShowToaster(false);
//       }, 3000);
//     } else {
//       // Show error toaster
//       setToasterType("error");
//       setToasterMessage("Error!");
//       setToasterDescription("Please fill in all required fields!");
//       setShowToaster(true);

//       setTimeout(() => setShowToaster(false), 3000);
//     }
//   };

//   return (
//     <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
//       <div className="grid grid-cols-4 gap-2">
//         {/* Shareholder Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Shareholder</label>
//           <Input
//             name="shareholder"
//             type="text"
//             value={bonusDividendData.shareholder}
//             readOnly
//             placeholder="Shareholder Name"
//             required
//           />
//         </div>

//         {/* Company Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Company</label>
//           <Select
//             value={bonusDividendData.company}
//             onChange={handleCompanyChange}
//             placeholder="Select Company"
//           >
//             <Select.Option value="jbbl">JBBL</Select.Option>
//             <Select.Option value="nefra">NEFRA</Select.Option>
//             <Select.Option value="hrl">HRL</Select.Option>
//             <Select.Option value="ubsl">UBSL</Select.Option>
//             <Select.Option value="nfs">NFS</Select.Option>
//           </Select>
//         </div>

//         {/* Received Date Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Received Date</label>
//           <DatePickers
//             pickerType="date"
//             value={bonusDividendData.receivedDate ? dayjs(bonusDividendData.receivedDate) : null}
//             onChange={handleDateChange}
//             placeholder="Select Date"
//           />
//         </div>

//         {/* Bonus Share Quantity Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Bonus Share Quantity (Units)</label>
//           <Input
//             name="bonusShareQuantity"
//             type="number"
//             value={bonusDividendData.bonusShareQuantity}
//             onChange={handleInputChange}
//             placeholder="Enter Quantity"
//             required
//           />
//         </div>
//       </div>

//       {/* Submit Button */}
//       <div className="flex justify-end p-4 m-2">
//         <Buttons
//           color="success"
//           label="Save Bonus Dividend"
//           icon={<FaSave />}
//           onClick={handleSubmit}
//           className="bg-green-600 text-white p-2 rounded"
//         />
//       </div>

//       {/* Toaster */}
//       {showToaster && (
//         <Toaster
//           text={`${toasterType === "success" ? "Success Toast" : "Error Toast"}`}
//           type={toasterType}
//           message={toasterMessage}
//           description={toasterDescription}
//           position="bottom-right"
//         />
//       )}
//     </div>
//   );
// };

// export default BonusDividendForm;
