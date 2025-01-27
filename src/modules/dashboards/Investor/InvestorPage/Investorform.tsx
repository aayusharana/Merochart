import React, { useState } from "react";
import { Form, message } from "antd";
import { MdDone } from "react-icons/md";
import Buttons from "@components/Button";
import InputField from "@components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import Selects from "@components/SelectField";
import jwtAxios from "@crema/services/auth/jwt-auth";


interface FormData {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  is_primary: boolean;
  remarks: string;
}

const InvestorForm: React.FC<any> = ({setIsThirdModelOpen}: any) => {
  const [formData, setFormData] = useState<FormData>({
    id: 0,
    first_name: "",
    last_name: "",
    investor_type: "",
    is_primary: false,
    remarks: "",
  });

  const token = localStorage.getItem("token");

  const [investorType, setInvestorType] = useState([
    { value: "Individual", label: "Individual" },
    { value: "Institutional", label: "Institutional" },
    { value: "Others", label: "Others" },
    { value: "Others", label: "Others" },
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
    console.log({ formData });
    try {
      const res = await jwtAxios.post(
        "/api/investor/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
  
      console.log("API Response:", res.data);
      message.success("Successfully added!"); 
      setIsThirdModelOpen(false);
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
            label="First Name"
            name="firs_name"
            required
            onChange={(value) => handleInputChange("first_name", value)}
            placeholder="Enter First Name"
          />

          <InputField
            label="Last Name"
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
              value={formData.investor_type}
              onChange={(value) => handleSelectChange("investor_type", value)}
              options={investorType}
              placeholder={"select Investor Type"} 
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
            onChange={(checked) => handleChange(checked)}
            className={"font-semibold"}
          />
        </Form.Item>

        <InputField
          label="remarks"
          name="remarks"
          type="textarea"
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChange("remarks", value)}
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
