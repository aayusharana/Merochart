import React, { useState } from "react";
import { Form } from "antd";
import { MdDone } from "react-icons/md";
import Buttons from "@components/Button";
import InputField from "@components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import Selects from "@components/SelectField";
import axios from "@crema/services/axios";
import { rest } from "lodash";

interface InvestorFormProps {
  onSubmit: (data: FormData) => void;
}

interface FormData {
  name: string;
  phone: string;
  investorType: string;
  email: string;
  is_primary: boolean;
}

const InvestorForm: React.FC<InvestorFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    name : "",
    phone: "",
    investorType: "",
    email: "",
    is_primary: false,
  });

  const [investorType, setInvestorType] = useState([
    { value: "individual", label: "individual" },
    { value: "corporate", label: "corporate" },
    { value: "institutional", label: "institutional" },
  ]);

  const handleAddNewOption = (newOption: string) => {
    setInvestorType((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleChange = (checked: boolean) => {
    setFormData((prevData) => ({
      ...prevData,
      is_primary: checked,
    }));
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    const {isPrimaryInvestor,remark,...rest}  = formData
    const data = {...rest}
    console.log(data)
    try {
      
     const res = await axios.post('http://192.168.1.75:8000/api/investor',data, { 
      withCredentials: true, // :white_check_mark: Add this to handle cookies/sessions 
    })
     
     console.log("response",res)
    } catch (error) {
      console.log("error ssssss",error)
    }
    onSubmit(formData);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2 ">
          Add Investor
        </h2>
      </div>
      <Form
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
        requiredMark={false}
      >
        <div className="grid grid-cols-2 gap-x-4">
          <InputField
            label=" full Name"
            name="name"
            required
            onChange={(value) => handleInputChange("name", value)}
            placeholder="Enter First Name"
          />

          <InputField
            label="Phone"
            name="phone"
            type="phonenumber"
            required
            onChange={(value) => handleInputChange("phone", value)}
            placeholder="Enter phone number"
          />
          <InputField
            label="Email"
            name="email"
            type="email"
            required
            onChange={(value) => handleInputChange("email", value)}
            placeholder="example@gmail.com"
          />

          <Form.Item
            name="InvestorType"
            rules={[
              { required: true, message: "Please select an investor type!" },
            ]}
          >
            <Selects
              label="Investor Type"
              placeholder="select Investor Type"
              value={formData.investorType}
              onChange={(value) => handleSelectChange("investorType", value)}
              options={investorType}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>
        </div>
        <Form.Item className=" ">
          <CustomCheckbox
            label="Primary Investor?"
            checked={formData.is_primary}
            onChange={handleChange}
            className={"font-semibold"}
          />
        </Form.Item>

        <InputField
          label="Remark"
          name="remark"
          type="textarea"
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChange("remark", value)}
        />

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
