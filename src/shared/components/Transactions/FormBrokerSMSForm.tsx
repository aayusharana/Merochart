import React, { useState } from 'react';
import { Select, Input } from 'antd';
import Buttons from '../Button';
import { FaEye } from 'react-icons/fa';

const FormBrokerSMSForm = () => {
    const [formData, setFormData] = useState({
        shareholder: '',
        message: '',
    });

    const handleSelectChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            shareholder: value,
        }));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const { value } = e.target;
        setFormData((prev) => ({
            ...prev,
            message: value,
        }));
    };

    const handleSubmit = () => {
        console.log('Form Data:', formData);
        // Add further actions such as API calls here
    };

    return (
        <div className="flex flex-col justify-start items-center w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
            <div className="flex flex-col mb-4 w-1/2">
                <label className="block font-medium mb-2 ">Shareholder: </label>
                <Select
                    placeholder="Select Share Holder"
                    onChange={handleSelectChange}
                    value={formData.shareholder}

                >
                    <Select.Option value="Shareholder A">Shareholder A</Select.Option>
                    <Select.Option value="Shareholder B">Shareholder B</Select.Option>
                    <Select.Option value="Shareholder C">Shareholder C</Select.Option>
                </Select>
            </div>

            <div className="flex flex-col mb-4 w-1/2">
                <label className="block font-medium mb-2">Message</label>
                <Input.TextArea
                    placeholder="Sample Message : BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
                    rows={4}
                    onChange={handleInputChange}
                    value={formData.message}
                    className="w-full"
                />
            </div>
            <div className='flex justify-center items-center'>
                <Buttons
                    color="success"
                    label=" Preview Transaction"
                    icon={<FaEye />}
                    className='bg-green-600 text-white p-2 rounded '
                    onClick={handleSubmit}
                >

                </Buttons>
            </div>
        </div>
    );
};

export default FormBrokerSMSForm;


// import React, { useState } from 'react';
// import { Select, Input } from 'antd';
// import Buttons from '../Button';
// import { FaEye } from 'react-icons/fa';
// import Toaster from '../Toaster'; // Make sure Toaster component is imported correctly

// const FormBrokerSMSForm = () => {
//     const [formData, setFormData] = useState({
//         shareholder: '',
//         message: '',
//     });

//     const [toasterType, setToasterType] = useState<"success" | "error">("success");
//     const [toasterMessage, setToasterMessage] = useState<string>("");
//     const [toasterDescription, setToasterDescription] = useState<string>("");

//     const handleSelectChange = (value: string) => {
//         setFormData((prev) => ({
//             ...prev,
//             shareholder: value,
//         }));
//     };

//     const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//         const { value } = e.target;
//         setFormData((prev) => ({
//             ...prev,
//             message: value,
//         }));
//     };

//     const handleSubmit = () => {
//         console.log('Form Data:', formData);

//         if (formData.shareholder && formData.message) {
//             // Show success toaster
//             setToasterType("success");
//             setToasterMessage("Transaction preview successful.");
//             setToasterDescription("Your data has been previewed successfully.");
//         } else {
//             // Show error toaster
//             setToasterType("error");
//             setToasterMessage("Error!");
//             setToasterDescription("Please fill out all fields.");
//         }
//     };

//     return (
//         <div className="flex flex-col justify-start items-center w-full my-[4px] py-[4px] h-[400px] overflow-y-auto">
//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2 ">Shareholder: </label>
//                 <Select
//                     placeholder="Select Share Holder"
//                     onChange={handleSelectChange}
//                     value={formData.shareholder}
//                 >
//                     <Select.Option value="Shareholder A">Shareholder A</Select.Option>
//                     <Select.Option value="Shareholder B">Shareholder B</Select.Option>
//                     <Select.Option value="Shareholder C">Shareholder C</Select.Option>
//                 </Select>
//             </div>

//             <div className="flex flex-col mb-4 w-1/2">
//                 <label className="block font-medium mb-2">Message</label>
//                 <Input.TextArea
//                     placeholder="Sample Message : BNo.XX Purchased on 2023-07-05 (MKHC 50 kitta @ 227) - BAmt.11,422.10"
//                     rows={4}
//                     onChange={handleInputChange}
//                     value={formData.message}
//                     className="w-full"
//                 />
//             </div>
//             <div className='flex justify-center items-center'>
//                 <Buttons
//                     color="success"
//                     label=" Preview Transaction"
//                     icon={<FaEye />}
//                     className='bg-green-600 text-white p-2 rounded '
//                     onClick={handleSubmit}
//                 />
//             </div>

//             {/* Display Toaster notification */}
//             <Toaster
//                 text={`${toasterType === "success" ? "Success Toast" : "Error Toast"}`}
//                 type={toasterType}
//                 message={toasterMessage}
//                 description={toasterDescription}
//                 position="bottom-right"
//             />
//         </div>
//     );
// };

// export default FormBrokerSMSForm;
