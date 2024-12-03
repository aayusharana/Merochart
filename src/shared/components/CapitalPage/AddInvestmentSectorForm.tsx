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
        onFinish={handleFinish}
        initialValues={formData}
      >
        <div className="grid grid-cols-2 gap-6">
          <Form.Item
           style={{ height: "35px", }}
            label="Investment Sector Type"
            name="investmentSectorType"
            rules={[
              { required: true, message: "Please select a sector type!" },
            ]}
          >
            <Select
             style={{ height: "35px", }}
              placeholder="Select Sector Type"
              onChange={handleSelectChange}
            >
              <Option value="technology">Technology</Option>
              <Option value="healthcare">Healthcare</Option>
              <Option value="real-estate">Real Estate</Option>
            </Select>
          </Form.Item>

          <Form.Item
           style={{ height: "35px", }}
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter an amount!" }]}
          >
            <Input
             style={{ height: "35px", }}
              type="number"
              placeholder="Enter Amount"
              onChange={handleAmountChange}
              value={formData.amount}
            />
          </Form.Item>

          <Form.Item label="Interest %" name="interestPercentage">
            <Input
             style={{ height: "35px", }}
              type="number"
              value={formData.interestPercentage}
              readOnly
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
