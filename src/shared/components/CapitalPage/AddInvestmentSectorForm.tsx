import React, { useState } from "react";
import { Form, Input, Select } from "antd";
import {FaBuilding, FaMoneyBillWave} from "react-icons/fa";
import Buttons from "../Button";
import { MdDone } from "react-icons/md";

const { Option } = Select;

interface AddInvestmentSectorFormProps {
  onSubmit: (data: any) => void;
}

const AddInvestmentSectorForm: React.FC<AddInvestmentSectorFormProps> = ({
  onSubmit,
}) => {
  const [formData, setFormData] = useState({
    investmentSectorType: "",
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
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          Add Investment Sector
        </h2>
      </div>

      <Form
        layout="vertical"
        className="space-y-4"
        onFinish={handleFinish}
        initialValues={formData}
      >
        <div className="grid grid-cols-2 gap-6">
          <Form.Item
            label="Investment Sector Type"
            name="investmentSectorType"
            rules={[
              { required: true, message: "Please select a sector type!" },
            ]}
          >
            <Select
              placeholder="Select Sector Type"
              suffixIcon={<FaBuilding className="text-gray-400" />}
              onChange={handleSelectChange}
            >
              <Option value="technology">Technology</Option>
              <Option value="healthcare">Healthcare</Option>
              <Option value="real-estate">Real Estate</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter an amount!" }]}
          >
            <Input
              type="number"
              placeholder="Enter Amount"
              suffix={<FaMoneyBillWave className="text-gray-400" />}
              onChange={handleAmountChange}
              value={formData.amount}
            />
          </Form.Item>

          <Form.Item label="Interest %" name="interestPercentage">
            <Input
              type="number"
              value={formData.interestPercentage}
              readOnly
              suffix={<FaMoneyBillWave className="text-gray-400" />}
            />
          </Form.Item>
        </div>

        <div className="flex justify-end items-center">
          <Buttons
          color="success"
          label="Add"
          variant=""
          htmlType="submit"
          icon = {<MdDone size={15}/>}

          />
        </div>
      </Form>
    </div>
  );
};

export default AddInvestmentSectorForm;
