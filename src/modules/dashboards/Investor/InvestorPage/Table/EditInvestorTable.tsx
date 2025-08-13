import React, { useState } from "react";
import { Form } from "antd";
import Buttons from "@/shared/components/Button";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@/shared/components/ReusableCheckbox/CustomCheckbox";
import Selects from "@/shared/components/SelectField";

interface Investor {
  id: number;
  first_name: string;
  last_name: string;
  investor_type: string;
  remarks: string;
  is_primary: boolean;
}

interface EditInvestorTableProps {
  investor: Investor;
  onSubmit: (updatedRecord: Investor) => void;
}

const EditInvestorTable: React.FC<EditInvestorTableProps> = ({
  investor,
  onSubmit,
}) => {
  const [formData, setFormData] = useState<Investor>({ ...investor });

  const [investorType, setInvestorType] = useState([
    { value: "individual", label: "individual" },
    { value: "corporate", label: "corporate" },
    { value: "institutional", label: "institutional" },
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
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFormSubmit = () => {
    onSubmit(formData);
  };

  return (
    <Form
      layout="vertical"
      onFinish={handleFormSubmit}
      initialValues={formData}
      requiredMark={false}
    >
      <div className="grid grid-cols-3 gap-x-4">
        <InputField
          label="first name"
          name="first_name"
          value={formData.first_name}
          onChange={(value) => handleInputChange("first_name", value as string)}
          placeholder=""
          required
        />
        <InputField
          label="last name"
          name="last_name"
          value={formData.last_name}
          onChange={(value) => handleInputChange("last_name", value as string)}
          placeholder=""
          required
        />
        <Selects
          label="Investor Type"
          placeholder="select Investor Type"
          value={formData.investor_type}
          onChange={(value) => handleSelectChange("investor_type", value as string)}
          options={investorType}
          onAddNewOption={handleAddNewOption}
          showSearch={true}
          required
        />
        <CustomCheckbox
          label="primary_investor?"
          checked={formData.is_primary}
          onChange={(checked) => handleInputChange("is_primary", checked)}
          className="mb-3"
        />
      </div>

      <InputField
        label="remarks"
        name="remarks"
        type="textarea"
        value={formData.remarks}
        onChange={(value) => handleInputChange("remarks", value as string)}
      />

      <div className="flex justify-end">
        <Buttons color="primary" label="Save" htmlType="submit" />
      </div>
    </Form>
  );
};

export default EditInvestorTable;
