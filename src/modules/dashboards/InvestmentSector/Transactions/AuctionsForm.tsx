import Buttons from '../../../../shared/components/Button';
import { Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import { FiSave } from 'react-icons/fi';

const AuctionsForm = () => {
    const [auctionData, setAuctionData] = useState({
        shareholder: 'Sunita Shrestha',
        company: '',
        date: '',
        quantity: '',
        rate: '',
        totalAmount: '',
    });

    // Handle changes in input fields
    const handleAuctionDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setAuctionData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Automatically calculate total amount when quantity or rate changes
    useEffect(() => {
        const total = parseFloat(auctionData.quantity) * parseFloat(auctionData.rate);
        setAuctionData((prevData) => ({
            ...prevData,
            totalAmount: isNaN(total) ? '' : total.toFixed(2),
        }));
    }, [auctionData.quantity, auctionData.rate]);

    // Handle Select component changes
    const handleCompanyChange = (value: string) => {
        setAuctionData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };

    // Handle DatePickers component changes
    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setAuctionData((prevData) => ({
            ...prevData,
            date: date ? date.format('YYYY-MM-DD') : '',
        }));
    };

    // Submit the form data
    const handleSubmit = () => {
        console.log(auctionData);
    };

    return (
        <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
            <div className="grid grid-cols-3 gap-2">
                {/* Shareholder Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Shareholder</label>
                    <Input
                        name="shareholder"
                        type="text"
                        value={auctionData.shareholder}
                        readOnly
                        placeholder="Enter Shareholder Name"
                        />
                </div>

                {/* Company Select Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Company</label>
                    <Select
                        value={auctionData.company}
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

                {/* Date Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Date</label>
                    <DatePickers
                        pickerType="date"
                       
                        value={auctionData.date ? dayjs(auctionData.date) : null}
                        onChange={handleDateChange}
                        placeholder="Select Date"
                    />
                </div>

                {/* Quantity Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Quantity</label>
                    <Input
                        name="quantity"
                        type="number"
                        value={auctionData.quantity}
                        onChange={handleAuctionDataChange}
                        placeholder="Enter Quantity"
                       
                    />
                </div>

                {/* Rate Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Rate</label>
                    <Input
                        name="rate"
                        type="number"
                        value={auctionData.rate}
                        onChange={handleAuctionDataChange}
                        placeholder="Enter Rate"
                       
                    />
                </div>

                {/* Total Amount Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Total Amount</label>
                    <Input
                        name="totalAmount"
                        type="text"
                        value={auctionData.totalAmount}
                        readOnly
                        placeholder="Total Amount"
                       
                    />
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end p-4 m-2">
                <Buttons
                    color="success"
                    label="Save Auctions Transaction"
                    icon={<FiSave />}
                    onClick={handleSubmit}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                />
            </div>
        </div>
    );
};

export default AuctionsForm;


// import Buttons from "../Button";
// import { Input, Select } from "antd";
// import DatePickers from "../DatePicker/DateRange";
// import { useState, useEffect } from "react";
// import dayjs from "dayjs";
// import { FiSave } from "react-icons/fi";
// import Toaster from "../Toaster";

// const ActionsForm = () => {
//   const [auctionData, setAuctionData] = useState({
//     shareholder: "",
//     company: "",
//     date: "",
//     quantity: "",
//     rate: "",
//     totalAmount: "",
//   });

//   //const [showToaster, setShowToaster] = useState<boolean>(false);
// //   const [toasterType, setToasterType] = useState<"success" | "error">("success");
// //   const [toasterMessage, setToasterMessage] = useState<string>("");
// //   const [toasterDescription, setToasterDescription] = useState<string>("");

//   // Handle changes in input fields
//   const handleAuctionDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setAuctionData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   // Automatically calculate total amount when quantity or rate changes
//   useEffect(() => {
//     const total = parseFloat(auctionData.quantity) * parseFloat(auctionData.rate);
//     setAuctionData((prevData) => ({
//       ...prevData,
//       totalAmount: isNaN(total) ? "" : total.toFixed(2),
//     }));
//   }, [auctionData.quantity, auctionData.rate]);

//   // Handle Select component changes
//   const handleCompanyChange = (value: string) => {
//     setAuctionData((prevData) => ({
//       ...prevData,
//       company: value,
//     }));
//   };

//   // Handle DatePickers component changes
//   const handleDateChange = (date: dayjs.Dayjs | null) => {
//     setAuctionData((prevData) => ({
//       ...prevData,
//       date: date ? date.format("YYYY-MM-DD") : "",
//     }));
//   };

//   // Submit the form data
//   const handleSubmit = () => {
//     if (
//       auctionData.shareholder &&
//       auctionData.company &&
//       auctionData.date &&
//       auctionData.quantity &&
//       auctionData.rate
//     ) {
//       console.log("IPO Data Saved:", auctionData);

//       // Show success toaster
//     //   setToasterType("success");
//     //   setToasterMessage("Success!");
//     //   setToasterDescription("Data saved successfully!");
//     //   setShowToaster(true);

//       // Clear the form and hide the toaster after a short delay
//       setTimeout(() => {
//         setAuctionData({
//           shareholder: "",
//           company: "",
//           date: "",
//           quantity: "",
//           rate: "",
//           totalAmount: "",
//         });
//     //  setShowToaster(false);
//       }, 3000);
//     } else {
//       // Show error toaster
//     //   setToasterType("error");
//     //   setToasterMessage("Error!");
//     //   setToasterDescription("Please fill all required fields!");
//     //   setShowToaster(true);

//     //   setTimeout(() => setShowToaster(false), 3000);
//     }
//   };

//   return (
//     <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
//       <div className="grid grid-cols-3 gap-2">
//         {/* Shareholder Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Shareholder</label>
//           <Input
//             name="shareholder"
//             type="text"
//             value={auctionData.shareholder}
//             readOnly
//             placeholder="Enter Shareholder Name"
//           />
//         </div>

//         {/* Company Select Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Company</label>
//           <Select
//             value={auctionData.company}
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

//         {/* Date Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Date</label>
//           <DatePickers
//             pickerType="date"
//             value={auctionData.date ? dayjs(auctionData.date) : null}
//             onChange={handleDateChange}
//             placeholder="Select Date"
//           />
//         </div>

//         {/* Quantity Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Quantity</label>
//           <Input
//             name="quantity"
//             type="number"
//             value={auctionData.quantity}
//             onChange={handleAuctionDataChange}
//             placeholder="Enter Quantity"
//           />
//         </div>

//         {/* Rate Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Rate</label>
//           <Input
//             name="rate"
//             type="number"
//             value={auctionData.rate}
//             onChange={handleAuctionDataChange}
//             placeholder="Enter Rate"
//           />
//         </div>

//         {/* Total Amount Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Total Amount</label>
//           <Input
//             name="totalAmount"
//             type="text"
//             value={auctionData.totalAmount}
//             readOnly
//             placeholder="Total Amount"
//           />
//         </div>
//       </div>

//       {/* Submit Button */}
//       <div className="flex justify-end p-4 m-2">
//       <Toaster
//          text="hello"
//           type={"error"}
//           message="hello"
//           description="hello"
//           position="bottom-right"
        
//         />
     
//         {/* <Buttons
//           color="success"
//           label="Save Auctions Transaction"
//           icon={<FiSave />}
//           onClick={handleSubmit}
//           className="bg-green-600 text-white px-4 py-2 rounded"
//         /> */}
//       </div>

//       {/* Toaster */}
      
       
//     </div>
//   );
// };

// export default ActionsForm;
