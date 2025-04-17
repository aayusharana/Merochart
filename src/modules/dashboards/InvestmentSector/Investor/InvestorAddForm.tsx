import React, { useCallback, useState } from "react";
import { Form, message } from "antd";
import Buttons from "@/shared/components/Button";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@/shared/components/ReusableCheckbox/CustomCheckbox";
import Selects from "@/shared/components/SelectField";
import jwtAxios from "@crema/services/auth/jwt-auth";

interface FormData {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  is_primary: boolean;
  remarks: string;
}
interface InvestorFormProps {
  addInvestorModal: (value: boolean) => void;
  addInvestor: (newInvestor: FormData) => void;
}

const InvestorForm: React.FC<InvestorFormProps> = ({
  addInvestorModal,
  addInvestor,
}) => {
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
  ]);

  const handleSelectChange = useCallback((field: string, value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  }, []);

  const handleChange = useCallback((checked: boolean) => {
    setFormData((prevData) => ({
      ...prevData,
      is_primary: checked,
    }));
  }, []);

  const handleInputChange = useCallback(
    (field: string, value: string | number) => {
      setFormData((prevData) => ({
        ...prevData,
        [field]: value,
      }));
    },
    []
  );

  const handleSubmit = async () => {
    try {
      const res = await jwtAxios.post(
        "/api/investor/investor-details/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );
      addInvestor(formData);
      addInvestorModal(false);
      message.success("Successfully added!");
    } catch (error: any) {
      if (error.response) {
        console.error("API Error Response:", error.response.data);
        message.error(
          `Error: ${error.response.data.detail || "Something went wrong"}`
        );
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
    <div className="flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2 m-0 ">
          Add Investor
        </h2>
      </div>
      <Form
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
        requiredMark={false}
      >
        <div className="grid grid-cols-3 gap-x-4 -mb-8">
          <InputField
            label="First Name"
            name="first_name"
            required
            onChange={(value) => handleInputChange("first_name", value)}
            placeholder="Enter first name"
          />

          <InputField
            label="Last Name"
            name="last_name"
            required
            onChange={(value) => handleInputChange("last_name", value)}
            placeholder="Enter last name"
          />

          <Form.Item
            name="investor_type"
            rules={[
              { required: true, message: "Please select an investor type!" },
            ]}
          >
            <Selects
              label="Investor Type"
              value={formData.investor_type}
              onChange={(value) => handleSelectChange("investor_type", value)}
              options={investorType}
              placeholder="select Investor Type"
              showSearch={true}
              required
            />
          </Form.Item>
        </div>
        <div className="mb-3">
          <CustomCheckbox
            label="Primary Investor?"
            checked={formData.is_primary}
            onChange={(checked) => handleChange(checked)}
            className={"font-semibold"}
          />
        </div>

        <div className="-mb-6">
          <InputField
            label="Remarks"
            name="remarks"
            type="textarea"
            placeholder="Enter Remarks"
            onChange={(value) => handleInputChange("remarks", value)}
          />
        </div>

        <div className="flex justify-end items-center">
          <Buttons
            color="primary"
            label="Submit"
            variant=""
            htmlType="submit"
          />
        </div>
      </Form>
    </div>
  );
};
export default InvestorForm;
