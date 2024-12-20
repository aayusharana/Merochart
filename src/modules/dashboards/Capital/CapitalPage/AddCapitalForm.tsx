import React, { useState } from "react";
import {Form} from "antd";
import Buttons from "@components/Button";
import { MdDone } from "react-icons/md";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import Selects from "@components/SelectField";
import InputField from "@components/ReusableInputs/InputFieldProps";

interface AddCapitalFormProps {
  onSubmit: (data: FormData) => void;
}
interface FormData {
  capitalType: string;
  source: string;
  amount: number;
  remarks: string;
  hasInterestRate: boolean;
}

const AddCapitalForm: React.FC<AddCapitalFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormData>({
    capitalType: "",
    source: "",
    amount: 0,
    remarks: "",
    hasInterestRate: false,
  });

  const [selectCapitalType, setSelectCapitalType] = useState([
    { value: "Individual", label: "Individual" },
    { value: "Corporate", label: "Corporate" },
    { value: "institutional", label: "institutional" },
  ]);

  const [selectSource, setSelectSource] = useState([
    { value: "Savings", label: "Savings" },
    { value: "investments", label: "investments" },
    { value: "other", label: "other" },
  ]);

  const handleAddNewOption = (
    field: "capitalType" | "source",
    newOption: string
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
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleChange = (checked: boolean) => {
    setFormData((prevData) => ({
      ...prevData,
      hasInterestRate: checked,
    }));
  };

  const handleInputChanges = (field: string, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          Add Capital
        </h2>
      </div>
      <Form
        requiredMark={false}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={formData}
      >
        <div className="grid grid-cols-2 gap-x-4">
          {/* <Form.Item
            label="Capital Type"
            name="capitalType"
            rules={[
              { required: true, message: "Please select a capital type!" },
            ]}
          > */}
            <Selects
              label="Select Capital Type"
              placeholder="Select Capital Type"
              value={formData.capitalType}
              onChange={(value) => handleSelectChange("capitalType", value)}
              options={selectCapitalType}
              onAddNewOption={(newOption) => handleAddNewOption("capitalType", newOption)}
              showSearch={true}
            />
          {/* </Form.Item> */}
          {/* <Form.Item
            label="Source"
            name="source"
            rules={[{ required: true, message: "Please select a source!" }]}
          > */}
            <Selects
              label="Select Source"
              placeholder="Select Source"
              value={formData.source}
              onChange={(value) => handleSelectChange("source", value)}
              options={selectSource}
              onAddNewOption={(newOption) => handleAddNewOption("source", newOption)}

              showSearch={true}
            />
          {/* </Form.Item> */}
          <InputField
            label="Amount"
            name="Amount"
            type="number"
            required
            onChange={(value) => handleInputChanges("expensesAmount", value)}
            placeholder="Enter expenses Amount"
          />
          <Form.Item name="hasInterestRate" valuePropName="checked">
            <CustomCheckbox
              label="Interest Rate"
              checked={formData.hasInterestRate}
              onChange={handleChange}
              className={"font-semibold mt-7"}
            />
          </Form.Item>
        </div>
        <InputField
          label="Remark"
          name="remark"
          type="textarea"
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChanges("remark", value)}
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
export default AddCapitalForm;
