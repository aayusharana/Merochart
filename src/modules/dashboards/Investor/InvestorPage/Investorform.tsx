import React, { useState } from "react";
import { Form, Select } from "antd";
import { MdDone } from "react-icons/md";
import Buttons from "@components/Button";
import InputField from "../../../../shared/components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "../../../../shared/components/ReusableCheckbox/CustomCheckbox";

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

  const handleCheckboxChange = (checked: boolean) => {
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
        requiredMark={false}
      >
        <div className="grid grid-cols-2 gap-2">
          <InputField
            label="First Name"
            name="firstName"
            required
            onChange={(value) => handleInputChange("firstName", value)}
            placeholder="Enter First Name"
          />

          <InputField
            label="Last Name"
            name="lastName"
            required
            onChange={(value) => handleInputChange("firstName", value)}
            placeholder="Enter Last Name"
          />

          <Form.Item
            label="Investor Type"
            name="investorType"
            rules={[
              { required: true, message: "Please select an investor type!" },
            ]}
          >
            <Select
              style={{ height: "35px" }}
              placeholder="Select Investor Type"
              onChange={(value) => handleSelectChange(value, "investorType")}
            >
              <Option value="individual">Individual</Option>
              <Option value="corporate">Corporate</Option>
              <Option value="institutional">Institutional</Option>
            </Select>
          </Form.Item>

          <Form.Item>
            <CustomCheckbox
              label="Primary Investor?"
              checked={formData.isPrimaryInvestor}
              onChange={(e) => handleCheckboxChange(e.target.checked)}
            />
          </Form.Item>

          <InputField
            label="Remark"
            name="remark"
            type="textarea"
            placeholder="Enter Remarks"
            onChange={(value) => handleInputChange("remark", value)}
          />
        </div>
        <div className="flex justify-end items-center">
          <Buttons
            color="primary"
            label="Add"
            variant=""
            htmlType="submit"
            icon={<MdDone size={15} />}
          />
        </div>
        
      </Form>
    </div>
  );
};
export default InvestorForm;
