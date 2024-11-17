import React, { useState } from 'react';
import { Input, Select, Form, Checkbox } from 'antd';
import Buttons from '../Button';

interface AddCapitalFormProps {
  onSubmit: (data: FormData) => void;
}

interface FormData {
  capitalType: string;
  source: string;
  amount: number;
  remarks: string;
  hasInterestRate: boolean;
}

const { Option } = Select;

const AddCapitalForm: React.FC<AddCapitalFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    capitalType: '',
    source: '',
    amount: 0,
    remarks: '',
    hasInterestRate: false,
  });

  const handleSelectChange = (key: keyof FormData, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleInputChange = (key: keyof FormData, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <div>
      <Form
        className="space-y-4 overflow-y-scroll h-[350px]"
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
      >
        <Form.Item
          label="Capital Type"
          name="capitalType"
          rules={[{ required: true, message: 'Please select a capital type!' }]}
        >
          <Select
            placeholder="Select Capital Type"
            style={{ width: '100%' }}
            onChange={(value) => handleSelectChange('capitalType', value)}
          >
            <Option value="individual">Individual</Option>
            <Option value="corporate">Corporate</Option>
            <Option value="institutional">Institutional</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Source"
          name="source"
          rules={[{ required: true, message: 'Please select a source!' }]}
        >
          <Select
            placeholder="Select Source"
            style={{ width: '100%' }}
            onChange={(value) => handleSelectChange('source', value)}
          >
            <Option value="savings">Savings</Option>
            <Option value="investments">Investments</Option>
            <Option value="other">Other</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="Amount"
          name="amount"
          rules={[{ required: true, message: 'Please enter an amount!' }]}
        >
          <Input
            type="number"
            placeholder="Enter Amount"
            onChange={(e) => handleInputChange('amount', Number(e.target.value))}
          />
        </Form.Item>

        <Form.Item label="Remarks" name="remarks">
          <Input
            placeholder="Enter Remarks"
            onChange={(e) => handleInputChange('remarks', e.target.value)}
          />
        </Form.Item>

        <Form.Item name="hasInterestRate" valuePropName="checked">
          <Checkbox
            checked={formData.hasInterestRate}
            onChange={(e) =>
              setFormData((prevData) => ({
                ...prevData,
                hasInterestRate: e.target.checked,
              }))
            }
          >
            Interest Rate
          </Checkbox>
        </Form.Item>

        <Form.Item>
          <Buttons
           color="success" 
          label="Add" 
          variant="" 
          htmlType="submit" />
        </Form.Item>
        <Form.Item>
          
        </Form.Item>
      </Form>
    </div>
  );
};

export default AddCapitalForm;
