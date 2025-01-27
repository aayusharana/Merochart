import React, { useEffect, useState } from "react";
import { Form, Input } from "antd";
import Buttons from "@components/Button";
import { MdDone } from "react-icons/md";
import InputField from "@components/ReusableInputs/InputFieldProps";
import Selects from "@components/SelectField";

interface AddInvestmentSectorFormProps {
  onSubmit: (data: any) => void;
}

const AddInvestmentSectorForm: React.FC<AddInvestmentSectorFormProps> = ({
  onSubmit,
}) => {
  const [form] = Form.useForm();
  const [formData, setFormData] = useState({
    investmentSectorType: "",
    amount: 0,
    interestPercentage: 0,
  });

  const [investmentSectorType, setInvestmentSectorType] = useState([
    { value: "Technology", label: "Technology" },
    { value: "Healthcare", label: "Healthcare" },
    { value: "RealState", label: "RealState" },
  ]);

  useEffect(() => {
    form.setFieldsValue(formData);
  }, [formData, form]);

  const handleAddNewOption = (newOption: string) => {
    setInvestmentSectorType((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  const handleSelectChange = (value: string) => {
    setFormData((prevData) => ({
      ...prevData,
      investmentSectorType: value,
    }));
  };

  const handleInputChange = (value: any) => {
    const amount = parseFloat(value) || 0;
    const interestPercentage = parseFloat((amount * 0.01).toFixed(2));

    setFormData((prevData) => ({
      ...prevData,
      amount,
      interestPercentage,
    }));
  };

  const handleFinish = () => {
    onSubmit(formData);
    console.log(formData);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
          Add Investment Sector
        </h2>
      </div>

      <Form
        form={form}
        requiredMark={false}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={formData}
      >
        <div className="grid grid-cols-2 gap-x-4">
          <Form.Item
            name="investmentSectorType"
            rules={[
              { required: true, message: "Please select a sector type!" },
            ]}
          >
            <Selects
              label="Investment Sector Type"
              placeholder="Select InvestmentSector Account"
              value={formData.investmentSectorType}
              onChange={handleSelectChange}
              options={investmentSectorType}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>

          <InputField
            label="Amount"
            name="amount"
            type="number"
            required
            onChange={(value) => handleInputChange(value)}
            placeholder="Enter Amount"
          />

          <Form.Item label="Interest %" name="interestPercentage">
            <Input
              type="number"
              value={formData.interestPercentage}
              
              readOnly
              style={{ height: "35px" }}
            />
          </Form.Item>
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

export default AddInvestmentSectorForm;
