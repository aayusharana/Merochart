// import Buttons from '../Button';
// import { Input, Select } from 'antd';
// import DatePicker from '../DatePicker/DateRange';
// import { useState } from 'react';
// import dayjs from 'dayjs';
// import { FaSave } from 'react-icons/fa';
// import Toaster from '../Toaster';  // Assuming you have a Toaster component

// interface CashDividendData {
//   shareholder: string;
//   receivedDate: string;
//   company: string;
//   cashDividend: string;
// }

// const CashDividendForm = () => {
//   const [showToaster, setShowToaster] = useState<boolean>(false);
//   const [toasterType, setToasterType] = useState<'success' | 'error'>('success');
//   const [toasterMessage, setToasterMessage] = useState<string>('');
//   const [toasterDescription, setToasterDescription] = useState<string>('');
//   const [cashDividendData, setCashDividendData] = useState<CashDividendData>({
//     shareholder: '',
//     receivedDate: '',
//     company: '',
//     cashDividend: '',
//   });

//   const [errors, setErrors] = useState({
//     company: '',
//     cashDividend: '',
//   });

//   // Handle changes in input fields
//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setCashDividendData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   // Handle Select component changes
//   const handleCompanyChange = (value: string) => {
//     setCashDividendData((prevData) => ({
//       ...prevData,
//       company: value,
//     }));
//   };

//   // Handle DatePicker component changes
//   const handleDateChange = (date: dayjs.Dayjs | null) => {
//     setCashDividendData((prevData) => ({
//       ...prevData,
//       receivedDate: date ? date.format('YYYY-MM-DD') : '',
//     }));
//   };

//   // Validate the form
//   const validateForm = () => {
//     const newErrors: typeof errors = {
//       company: '',
//       cashDividend: '',
//     };
//     let isValid = true;

//     if (!cashDividendData.company) {
//       newErrors.company = 'Company is required';
//       isValid = false;
//     }
//     if (!cashDividendData.cashDividend || Number(cashDividendData.cashDividend) <= 0) {
//       newErrors.cashDividend = 'Cash Dividend must be greater than 0';
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   // Submit the form data
//   const handleSubmit = () => {
//     if (validateForm()) {
//       // Show success toaster
//       setToasterMessage('Cash Dividend saved successfully!');
//       setToasterDescription('The cash dividend data has been stored.');
//       setToasterType('success');
//       setShowToaster(true);
//       console.log('Form Data:', cashDividendData);
//     } else {
//       // Show error toaster
//       setToasterMessage('Form submission failed.');
//       setToasterDescription('Please check the errors and try again.');
//       setToasterType('error');
//       setShowToaster(true);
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
//             value={cashDividendData.shareholder}
//             readOnly
//             placeholder="Enter Shareholder Name"
//             required
//           />
//         </div>

//         {/* Company Select Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Company</label>
//           <Select
//             value={cashDividendData.company}
//             onChange={handleCompanyChange}
//             placeholder="Select Company"
//           >
//             <Select.Option value="jbbl">JBBL</Select.Option>
//             <Select.Option value="nefra">NEFRA</Select.Option>
//             <Select.Option value="hrl">HRL</Select.Option>
//             <Select.Option value="ubsl">UBSL</Select.Option>
//             <Select.Option value="nfs">NFS</Select.Option>
//           </Select>
//           {errors.company && <p className="text-red-600 text-sm mt-1">{errors.company}</p>}
//         </div>

//         {/* Received Date Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Received Date</label>
//           <DatePicker
//             pickerType="date"
//             value={cashDividendData.receivedDate ? dayjs(cashDividendData.receivedDate) : null}
//             onChange={handleDateChange}
//             placeholder="Select Date"
//           />
//         </div>

//         {/* Cash Dividend Field */}
//         <div className="flex flex-col">
//           <label className="font-medium">Cash Dividend (Rs.)</label>
//           <Input
//             name="cashDividend"
//             type="number"
//             value={cashDividendData.cashDividend}
//             onChange={handleInputChange}
//             placeholder="Enter Cash Dividend Amount"
//             required
//           />
//           {errors.cashDividend && <p className="text-red-600 text-sm mt-1">{errors.cashDividend}</p>}
//         </div>
//       </div>

//       {/* Submit Button */}
//       <div className="flex justify-end p-4 m-2">
//         <Buttons
//           color="success"
//           label="Save Cash Dividend"
//           icon={<FaSave />}
//           onClick={handleSubmit}
//           className="bg-green-600 text-white p-2 rounded"
//         />
//       </div>

//       {/* Toaster Notification */}
//       {showToaster && (
//       <Toaster
//        text={`${toasterType === "success" ? "Success Toast" : "Error Toast"}`}
//         message={toasterMessage}
//         description={toasterDescription}
//         type={toasterType}
//         position="bottom-right"
       
//       />
//       )}
//     </div>
//   );
// };

// export default CashDividendForm;



import Buttons from '../../../../shared/components/Button';
import { Input, Select } from 'antd';
import DatePicker from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs from 'dayjs';
import { FaSave } from 'react-icons/fa';

interface CashDividendData {
    shareholder: string;
    receivedDate: string;
    company: string;
    cashDividend: string;
  }
  
const CashDividendForm = () => {
    const [cashDividendData, setCashDividendData]= useState<CashDividendData> ({
        shareholder: '',
        receivedDate: '',
        company: '',
        cashDividend: '',
    });

    const [errors, setErrors] = useState({
        company: '',
        cashDividend: '',
    });

    // Handle changes in input fields
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCashDividendData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Handle Select component changes
    const handleCompanyChange = (value: string) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            company: value,
        }));
    };

    // Handle DatePicker component changes
    const handleDateChange = (date: dayjs.Dayjs | null) => {
        setCashDividendData((prevData) => ({
            ...prevData,
            receivedDate: date ? date.format('YYYY-MM-DD') : '',
        }));
    };

    // Validate the form
    const validateForm = () => {
        const newErrors: typeof errors = {
            company: '',
            cashDividend: '',
        };
        let isValid = true;

        if (!cashDividendData.company) {
            newErrors.company = 'Company is required';
            isValid = false;
        }
        if (!cashDividendData.cashDividend || Number(cashDividendData.cashDividend) <= 0) {
            newErrors.cashDividend = 'Cash Dividend must be greater than 0';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Submit the form data
    const handleSubmit = () => {
        if (validateForm()) {
            console.log('Form Data:', cashDividendData);
        }
    };

    return (
        <div className="w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
            <div className="grid grid-cols-4 gap-2">
                {/* Shareholder Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Shareholder</label>
                    <Input
                        name="shareholder"
                        type="text"
                        value={cashDividendData.shareholder}
                        readOnly
                        placeholder="Enter Shareholder Name"
                       
                        required
                    />
                </div>

                {/* Company Select Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Company</label>
                    <Select
                        value={cashDividendData.company}
                        onChange={handleCompanyChange}
                        placeholder="Select Company"
                       
                    >
                        <Select.Option value="jbbl">JBBL</Select.Option>
                        <Select.Option value="nefra">NEFRA</Select.Option>
                        <Select.Option value="hrl">HRL</Select.Option>
                        <Select.Option value="ubsl">UBSL</Select.Option>
                        <Select.Option value="nfs">NFS</Select.Option>
                    </Select>
                    {errors.company && <p className="text-red-600 text-sm mt-1">{errors.company}</p>}
                </div>

                {/* Received Date Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Received Date</label>
                    <DatePicker
                        pickerType="date"
                       
                        value={cashDividendData.receivedDate ? dayjs(cashDividendData.receivedDate) : null}
                        onChange={handleDateChange}
                        placeholder="Select Date"
                    />
                </div>

                {/* Cash Dividend Field */}
                <div className="flex flex-col">
                    <label className="font-medium">Cash Dividend (Rs.)</label>
                    <Input
                        name="cashDividend"
                        type="number"
                        value={cashDividendData.cashDividend}
                        onChange={handleInputChange}
                        placeholder="Enter Cash Dividend Amount"
                       
                        required
                    />
                    {errors.cashDividend && <p className="text-red-600 text-sm mt-1">{errors.cashDividend}</p>}
                </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end p-4 m-2">
                <Buttons
                    color="success"
                    label="Save Cash Dividend"
                    icon={<FaSave />}
                    onClick={handleSubmit}
                    className="bg-green-600 text-white p-2 rounded"
                />
            </div>
        </div>
    );
};

export default CashDividendForm;
