// import React, { useState } from 'react';
// import { Input, Select, Checkbox, Form } from 'antd';
// import Buttons from '../Button';

// interface InvestorFormProps {}

// interface FormData {
//   firstName: string;
//   lastName: string;
//   investorType: string;
//   remark: string;
//   isPrimaryInvestor: boolean;
  
// }

// const { Option } = Select;

// const InvestorForm: React.FC<InvestorFormProps> = () => {
//   const [formData, setFormData] = useState<FormData>({
//     firstName: '',
//     lastName: '',
//     investorType: '',
//     remark: '',
//     isPrimaryInvestor: false,
    
//   });


//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSelectChange = (value: string) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       investorType: value,
//     }));
//   };

//   const handleCheckboxChange = (e: any) => {
//     const { checked } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       isPrimaryInvestor: checked,
//     }));
//   };

//   const handleSubmit = () => {
//     console.log(formData);
    
//   };

//   return (
//     <div>
//       <Form className="space-y-4">
//         <div>
//           <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
//             First Name
//           </label>
//           <Input
//             id="firstName"
//             name="firstName"
//             value={formData.firstName}
//             onChange={handleChange}
//             placeholder="Enter First Name"
//           />
//         </div>

//         <div>
//           <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
//             Last Name
//           </label>
//           <Input
//             id="lastName"
//             name="lastName"
//             value={formData.lastName}
//             onChange={handleChange}
//             placeholder="Enter Last Name"
           
//           />
//         </div>

//         <div>
//           <label htmlFor="investorType" className="block text-sm font-medium text-gray-700">
//             Investor Type
//           </label>
//           <Select
//             id="investorType"
//             value={formData.investorType}
//             onChange={handleSelectChange}
//             placeholder="Select Investor Type"
//             style={{ width: '100%' }}
//           >
//             <Option value="">Select Type</Option>
//             <Option value="individual">Individual</Option>
//             <Option value="corporate">Corporate</Option>
//             <Option value="institutional">Institutional</Option>
//           </Select>
//         </div>

//         <div>
//           <label htmlFor="remark" className="block text-sm font-medium text-gray-700">
//             Remark
//           </label>
//           <Input
//             id="remark"
//             name="remark"
//             value={formData.remark}
//             onChange={handleChange}
//             placeholder="Enter Remark"
//           />
//         </div>

//         <div className="flex items-center">
//           <Checkbox
//             id="isPrimaryInvestor"
//             checked={formData.isPrimaryInvestor}
//             onChange={handleCheckboxChange}
//           >
//             Is Primary Investor?
//           </Checkbox>
//         </div>

//         <Buttons color="success" label="Add" variant="" onClick={handleSubmit} />
//       </Form>

    
//     </div>
//   );
// };

// export default InvestorForm;

import React, { useState } from 'react';
import { Input, Select, Checkbox, Form } from 'antd';
import Buttons from '../Button';

interface InvestorFormProps {}

interface FormData {
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;
}

const { Option } = Select;

const InvestorForm: React.FC<InvestorFormProps> = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    investorType: '',
    remark: '',
    isPrimaryInvestor: false,
  });

  const handleSelectChange = (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      investorType: value,
    }));
  };

  const handleCheckboxChange = (e: any) => {
    const { checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      isPrimaryInvestor: checked,
    }));
  };

  const handleSubmit = (values: FormData) => {
    console.log('Form Submitted:', values);
  };

  return (
    <div>
      <Form className="space-y-4 overflow-y-scroll h-[350px]"
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
      >
        <Form.Item
          label="First Name"
          name="firstName"
          rules={[{ required: true, message: 'Please enter your first name!' }]}
        >
          <Input
            placeholder="Enter First Name"
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
          />
        </Form.Item>

        <Form.Item
          label="Last Name"
          name="lastName"
          rules={[{ required: true, message: 'Please enter your last name!' }]}
        >
          <Input
            placeholder="Enter Last Name"
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
          />
        </Form.Item>

        <Form.Item
          label="Investor Type"
          name="investorType"
          rules={[{ required: true, message: 'Please select an investor type!' }]}
        >
          <Select
            placeholder="Select Investor Type"
            style={{ width: '100%' }}
            onChange={handleSelectChange}
          >
            <Option value="">Select Type</Option>
            <Option value="individual">Individual</Option>
            <Option value="corporate">Corporate</Option>
            <Option value="institutional">Institutional</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Remark" name="remark">
          <Input
            placeholder="Enter Remark"
            onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
          />
        </Form.Item>

        <Form.Item name="isPrimaryInvestor" valuePropName="checked">
          <Checkbox
            onChange={handleCheckboxChange}
          >
            Is Primary Investor?
          </Checkbox>
        </Form.Item>

        <Form.Item>
          <Buttons color="success" label="Add" variant="" htmlType="submit" />
        </Form.Item>
      </Form>
    </div>
  );
};

export default InvestorForm;
