import React, { useState } from "react";
import { Form, message } from "antd";
import { MdDone } from "react-icons/md";
import Buttons from "@components/Button";
import InputField from "@components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import Selects from "@components/SelectField";
import axios from "@crema/services/axios";

interface InvestorFormProps {
  onSubmit: (data: FormData) => void;
}

interface FormData {
  first_name: string;
  last_name: string;
  investor_type: string;
  is_primary: false;
  remarks: string;
}

const InvestorForm: React.FC<InvestorFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    first_name: "",
    last_name: "",
    investor_type: "",
    is_primary: false,
    remarks: "",
  });

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzM2Mzk4NDI2LCJpYXQiOjE3MzYzOTgxMjYsImp0aSI6IjdiY2Y0Zjg1MGJjOTRhMDliOWU5ODhmM2YxMDAxNmQ5IiwidXNlcl9pZCI6M30._nKOVc7Z6-kEQemVHaWib9Akuyt6sUwyNlzLmU1Q_jo";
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
    const { remarks, ...rest } = formData;
    const data = { ...rest };

    // console.log({ formData });
    try {
      const res = await axios.post(
        "https://nepse-trends.arjun.name.np/api/investor/",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`, 
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          withCredentials: true,
        }
      );
  
      console.log("API Response:", res.data);
      message.success("Successfully added!"); 
    } catch (error:any) {
      if (error.response) {
        console.error("API Error Response:", error.response.data);
       message.error(`Error: ${error.response.data.detail || "Something went wrong"}`);
      } else if (error.request) {
        console.error("API Error Request:", error.request);
        message.error("Error: No response received from the server.");
      } else {
        console.error("Error Message:", error.message);
        message.error("Error: Unable to submit the form.");
      }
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
        <div className="grid grid-cols-3 gap-x-4">
          <InputField
            label="first name"
            name="first_name"
            required
            onChange={(value) => handleInputChange("first_name", value)}
            placeholder="Enter First Name"
          />

          <InputField
            label="last name"
            name="last_name"
            required
            onChange={(value) => handleInputChange("last_name", value)}
            placeholder="Enter the last name"
          />

          <Form.Item
            name="investor_type"
            rules={[
              { required: true, message: "Please select an investor type!" },
            ]}
          >
            <Selects
              label="investor type"
              placeholder="select Investor Type"
              value={formData.investor_type}
              onChange={(value) => handleSelectChange("investor_type", value)}
              options={investorType}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>
        </div>
        <Form.Item className=" ">
          <CustomCheckbox
            label="is primary?"
            checked={formData.is_primary}
            onChange={(checked) => handleChange(checked)}
            className={"font-semibold"}
          />
        </Form.Item>

        <InputField
          label="remarks"
          name="remarks"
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
