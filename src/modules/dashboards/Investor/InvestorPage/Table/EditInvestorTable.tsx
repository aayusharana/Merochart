import React, { useState } from "react";
import { Form } from "antd";
import Buttons from "@components/Button";
import InputField from "@components/ReusableInputs/InputFieldProps";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import Selects from "@components/SelectField";


interface DataType {
  key: number;
  firstName: string;
  lastName: string;
  investorType: string;
  remark: string;
  isPrimaryInvestor: boolean;
}

interface EditInvestorTableProps {
  record: DataType;
  onSubmit: (updatedRecord: DataType) => void;
}

const EditInvestorTable: React.FC<EditInvestorTableProps> = ({ record, onSubmit }) => {
  const [formData, setFormData] = useState<DataType>({ ...record });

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
    <Form layout="vertical" onFinish={handleFormSubmit} initialValues={formData} requiredMark={false}>
      <div className="grid grid-cols-3 gap-x-4">
        <InputField
          label="First Name"
          name="firstName"
          onChange={(value) => handleInputChange("firstName", value)}
          placeholder=""
          required
        />
        <InputField
          label="Last Name"
          name="lastName"
          onChange={(value) => handleInputChange("lastName", value)}
          placeholder=""
          required
        />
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
         <CustomCheckbox
        label="Primary Investor?"
        checked={formData.isPrimaryInvestor}
        onChange={(checked) => handleInputChange("isPrimaryInvestor", checked)}
        className={""}
      />
      </div>

     
      <InputField
        label="Remark"
        name="remark"
        value={formData.remark}
        onChange={(value) => handleInputChange("remark", value)}
        
      />

      <div className="flex justify-end">
        <Buttons color="primary" label="Save" htmlType="submit" />
      </div>
    </Form>
  );
};

export default EditInvestorTable;
