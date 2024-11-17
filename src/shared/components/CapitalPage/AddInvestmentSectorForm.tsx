import React, { useState } from 'react';
import { Form, Input, Select } from 'antd';
import Buttons from '../Button';

const { Option } = Select;

interface AddInvestmentSectorFormProps {
  onSubmit: (data: any) => void;
}

const AddInvestmentSectorForm: React.FC<AddInvestmentSectorFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    investmentSectorType: '',
    amount: 0,
    interestPercentage: 0,
  });

  const handleSelectChange = (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      investmentSectorType: value,
    }));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const amount = parseFloat(e.target.value) || 0;

    // Assuming a fixed interest rate of 1% for calculation
    const interestPercentage = parseFloat((amount * 0.01).toFixed(2));

    setFormData((prevData) => ({
      ...prevData,
      amount,
      interestPercentage,
    }));
  };

  const handleFinish = () => {
    onSubmit(formData);
  };

  return (
    <Form
      layout="vertical"
      className="space-y-4"
      onFinish={handleFinish}
      initialValues={formData}
    >
      <Form.Item
        label="Investment Sector Type"
        name="investmentSectorType"
        rules={[{ required: true, message: 'Please select a sector type!' }]}
      >
        <Select
          placeholder="Select Sector Type"
          onChange={handleSelectChange}
          style={{ width: '100%' }}
        >
          <Option value="technology">Technology</Option>
          <Option value="healthcare">Healthcare</Option>
          <Option value="real-estate">Real Estate</Option>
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
          onChange={handleAmountChange} 
          value={formData.amount} 
        />
      </Form.Item>

      <Form.Item
        label="Interest %"
        name="interestPercentage"
      >
        <Input 
          type="number" 
          value={formData.interestPercentage} 
          readOnly 
        />
      </Form.Item>

      <Form.Item>
        <Buttons
          color="success"
          label="Add"
          variant=""
          htmlType="submit"
        />
      </Form.Item>
    </Form>
  );
};

export default AddInvestmentSectorForm;
