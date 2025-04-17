import { Form } from "antd";
import React, { useEffect, useState } from "react";
import { FiSave } from "react-icons/fi";

import Buttons from "@/shared/components/Button";
import CustomCheckbox from "@/shared/components/ReusableCheckbox/CustomCheckbox";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import Selects from "@/shared/components/SelectField";

interface EditCapitalFormProps {
  initialData: any;

  onSubmit: (data: any) => void;
}

interface FormData {
  key: number;
  capitalType: string;
  source: string;
  amount: string;
  remark: string;
  hasInterestRate: boolean;
}

const EditCapitalForm: React.FC<EditCapitalFormProps> = ({
  onSubmit,
  initialData,
}) => {
  const [formData, setFormData] = useState<FormData>(
    initialData || {
      key: Date.now(),
      capitalType: "",
      source: "",
      amount: "",
      remark: "",
      hasInterestRate: false,
    },
  );

  const [selectCapitalType, setSelectCapitalType] = useState([
    { value: "Individual", label: "Individual" },
    { value: "Corporate", label: "Corporate" },
    { value: "Institutional", label: "Institutional" },
  ]);

  const [selectSource, setSelectSource] = useState([
    { value: "Savings", label: "Savings" },
    { value: "Investments", label: "Investments" },
    { value: "Other", label: "Other" },
  ]);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleAddNewOption = (
    field: "capitalType" | "source",
    newOption: string,
  ) => {
    if (field === "capitalType") {
      setSelectCapitalType((prev) => [
        ...prev,
        { value: newOption, label: newOption },
      ]);
    } else if (field === "source") {
      setSelectSource((prev) => [
        ...prev,
        { value: newOption, label: newOption },
      ]);
    }
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prevData) => ({ ...prevData, hasInterestRate: checked }));
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prevData) => ({ ...prevData, [field]: value }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          Edit Capital
        </h2>
      </div>
      <Form
        requiredMark={false}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
      >
        <div className="grid grid-cols-3 gap-x-4">
          <Form.Item
            name="capitalType"
            rules={[
              { required: true, message: "Please select a capital type!" },
            ]}
          >
            <Selects
              label="Capital Type"
              placeholder="Select Capital Type"
              value={formData.capitalType}
              onChange={(value) => handleSelectChange("capitalType", value)}
              options={selectCapitalType}
              onAddNewOption={(newOption) =>
                handleAddNewOption("capitalType", newOption)
              }
              showSearch={true}
              required
            />
          </Form.Item>
          <Form.Item
            name="source"
            rules={[{ required: true, message: "Please select a source!" }]}
          >
            <Selects
              label="Source"
              placeholder="Select Source"
              value={formData.source}
              onChange={(value) => handleSelectChange("source", value)}
              options={selectSource}
              onAddNewOption={(newOption) =>
                handleAddNewOption("source", newOption)
              }
              required
              showSearch={true}
            />
          </Form.Item>
          <InputField
            label="Amount"
            name="amount"
            type="number"
            value={formData.amount}
            required
            onChange={(value) => handleInputChange("amount", value)}
            placeholder="Enter Amount"
          />
          <Form.Item name="hasInterestRate" valuePropName="checked">
            <CustomCheckbox
              label="Has Interest Rate"
              checked={formData.hasInterestRate}
              onChange={handleCheckboxChange}
              className="font-semibold"
            />
          </Form.Item>
        </div>
        <InputField
          label="Remarks"
          name="remarks"
          type="textarea"
          value={formData.remark}
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChange("remark", value)}
        />

        <div className="flex justify-end items-center">
          <Buttons
            color="primary"
            label="Update"
            variant=""
            htmlType="submit"
            icon={<FiSave />}
          />
        </div>
      </Form>
    </div>
  );
};

export default EditCapitalForm;
