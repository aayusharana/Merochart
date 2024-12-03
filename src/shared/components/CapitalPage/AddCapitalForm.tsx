import React, { useState } from "react";
import { Input, Select, Checkbox, Form } from "antd";
import { FaBuilding, FaPiggyBank, FaMoneyBillWave, } from "react-icons/fa";
import Buttons from "../Button";
import { MdDone } from "react-icons/md";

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
    capitalType: "",
    source: "",
    amount: 0,
    remarks: "",
    hasInterestRate: false,
  });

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
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
         
          Add Capital
        </h2>
      </div>

      <Form
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
      >
        <div className="grid grid-cols-2 gap-6">
          <Form.Item
          style={{ height: "35px", }}
            label="Capital Type"
            name="capitalType"
            rules={[{ required: true, message: "Please select a capital type!" }]}
          
          >
            <Select
              style={{ height: "35px", }}
              placeholder="Select Capital Type"
              onChange={(value) => handleInputChange("capitalType", value)}
            >
              <Option value="individual">Individual</Option>
              <Option value="corporate">Corporate</Option>
              <Option value="institutional">Institutional</Option>
            </Select>
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            label="Source"
            name="source"
            rules={[{ required: true, message: "Please select a source!" }]}
       
          >
            <Select
              style={{ height: "35px", }}
              placeholder="Select Source"
              onChange={(value) => handleInputChange("source", value)}
            >
              <Option value="savings">Savings</Option>
              <Option value="investments">Investments</Option>
              <Option value="other">Other</Option>
            </Select>
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            label="Amount"
            name="amount"
            rules={[{ required: true, message: "Please enter an amount!" }]}
          >
            <Input
              type="number"
              placeholder="Enter Amount"
              onChange={(e) => handleInputChange("amount", Number(e.target.value))}
            />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
          label="Remarks" name="remarks">
            <Input
              placeholder="Enter Remarks"
              onChange={(e) => handleInputChange("remarks", e.target.value)}
            />
          </Form.Item>
        </div>
        <Form.Item name="hasInterestRate" valuePropName="checked">
          <Checkbox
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

       
        <div className="flex justify-end items-center">
        <Buttons
          color="success"
          label="Add"
          variant=""
          htmlType="submit"
          icon={<MdDone size={15}/>}
          />
        </div>
      </Form>
    </div>
  );
};

export default AddCapitalForm;
