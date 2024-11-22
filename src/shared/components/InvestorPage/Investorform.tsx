import React, { useState } from "react";
import { Input, Select, Checkbox, Form } from "antd";
import { FaBuilding, FaUser} from "react-icons/fa";
import Buttons from "../Button"
import { MdDone } from "react-icons/md";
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

const InvestorForm: React.FC<InvestorFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    investorType: "",
    remark: "",
    isPrimaryInvestor: false,
  });

  const handleSelectChange = (value: string, field: keyof FormData) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleCheckboxChange = (e: any) => {
    const { checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      isPrimaryInvestor: checked,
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
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          Add Investor
        </h2>
      </div>
      <Form
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-6">
          <Form.Item
            label="First Name"
            name="firstName"
            rules={[
              { required: true, message: "Please enter your first name!" },
            ]}
          >
            <Input
              suffix={<FaUser
                 className="text-gray-500" />}
              onChange={(e) =>
                setFormData({ ...formData, firstName: e.target.value })
              }
            />
          </Form.Item>

          <Form.Item
            label="Last Name"
            name="lastName"
            rules={[
              { required: true, message: "Please enter your last name!" },
            ]}
          >
            <Input
            className="text-gray-800"
              suffix={<FaUser className="text-gray-500" />}
              onChange={(e) =>
                setFormData({ ...formData, lastName: e.target.value })
              }
            />
          </Form.Item>

          <Form.Item
            label="Investor Type"
            name="investorType"
            rules={[
              { required: true, message: "Please select an investor type!" },
            ]}
          >
            <Select
              placeholder="Select Investor Type"
              suffixIcon={<FaBuilding className=" text-gray-500" />}
              onChange={(value) => handleSelectChange(value, "investorType")}
            >
              <Option value="individual">Individual</Option>
              <Option value="corporate">Corporate</Option>
              <Option value="institutional">Institutional</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Remark" name="remark">
            <Input
              placeholder="Enter Remarks"
              onChange={(e) => handleInputChange("remark", e.target.value)}
            />
          </Form.Item>
        </div>
        <Form.Item name="isPrimaryInvestor" valuePropName="checked">
          <Checkbox onChange={handleCheckboxChange}>Primary Investor?</Checkbox>
        </Form.Item>
        <div className="flex justify-end items-center ">
          <Buttons
          color="success"
          label="Add"
          variant=""
          htmlType="submit"
          icon ={<MdDone size={15}/>}
          />
        </div>
      </Form>
    </div>
  );
};
export default InvestorForm;
