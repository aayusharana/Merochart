import React, { useState } from "react";
import { Form } from "antd";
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
  firstName: string;
  lastName: string;
  investorType: string;
  isPrimaryInvestor: boolean;
  remark: string;
}

const InvestorForm: React.FC<InvestorFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    investorType: "",
    isPrimaryInvestor: false,
    remark: "",
  });

  const token = "23a079619bf409c1bbeaca5f9ca2285b0e56fc02";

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
      isPrimaryInvestor: checked,
    }));
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    // const {remark,...rest}  = formData
    // const data = {...rest}
    console.log({ formData });
    try {
      //  const res = await axios.post('http://192.168.1.75:8000/api/investor',formData, {
      //   withCredentials: true, // :white_check_mark: Add this to handle cookies/sessions
      // })

      const res = await axios.post(
        "http://192.168.1.75:8000/api/investor",
        formData,
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );

      console.log("response", res);
    } catch (error) {
      console.log("error ssssss", error);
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
            onChange={(value) => handleInputChange("lastName", value)}
            placeholder="Enter the last name"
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
            checked={formData.isPrimaryInvestor}
            onChange={(checked) => handleChange(checked)}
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
