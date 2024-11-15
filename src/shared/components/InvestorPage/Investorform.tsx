import React, { useState } from 'react';
import { Input, Select, Checkbox, Form } from 'antd';
import Buttons from '../Button';

interface InvestorFormProps {
  onSubmit: (data: FormData) => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;
  
}

const { Option } = Select;

const InvestorForm: React.FC<InvestorFormProps> = ({onSubmit}) => {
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

  const handleSubmit = () => {
    onSubmit(formData);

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
          <Buttons
           color="success" 
          label="Add" 
          variant="" 
          htmlType="submit" />
        </Form.Item>
      </Form>
    </div>
  );
};

export default InvestorForm;
