import React, { useState } from "react";
import { Form } from "antd";
import CalendarPicker from "@components/CalendarPicker/CalendarPicker";
import InputField from "@components/ReusableInputs/InputFieldProps";
import FileUploader from "@components/FileUploader";
import Selects from "@components/SelectField";
import Buttons from "@components/Button";
import { FiSave } from "react-icons/fi";

interface AddIncomeFormProps {
  onCancel: () => void;
  onSubmit: (values: any) => void;
  formValues: any;
  setFormValues: (values: any) => void;
}

const AddIncomeForm: React.FC<AddIncomeFormProps> = ({
  onSubmit,
  formValues,
  setFormValues,
}) => {
  const [form] = Form.useForm();

  const [incomeCategories, setIncomeCategories] = useState([
    { value: "Cash", label: "Cash" },
    { value: "Bank", label: "Bank" },
    { value: "Investment", label: "Investment" },
  ]);

  const [paymentMethods, setPaymentMethods] = useState([
    { value: "credit_card", label: "Credit Card" },
    { value: "paypal", label: "PayPal" },
    { value: "cheque", label: "Cheque" },
    { value: "bank_transfer", label: "Bank Transfer" },
    { value: "phone_pay", label: "Phone Pay" },
  ]);

  const [chooseInvestors, setChooseInvestors] = useState([
    { value: "all_investors", label: "All Investors" },
    { value: "top_investors", label: "Top Investors" },
    { value: "new_investors", label: "New Investors" },
    { value: "returning_investors", label: "Returning Investors" },
  ]);

  const [payeeNames, setpayeeNames] = useState([
    { value: "ABC", label: "ABC" },
    { value: "XYZ", label: "XYZ" },
    { value: "DEF", label: "DEF" },
  ]);

  const [incomeAccounts, setIncomeAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578901", label: "0012356578901" },
  ]);

  const handleInputChange = (field: string, value: string | number) => {
    console.log(`Field: ${field}, Value: ${value}`);
    setFormValues({
      ...formValues,
      [field]: value,
    });
  };

  const handleAddNewOption = (newOption: string) => {
    setPaymentMethods((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);

    setpayeeNames((prev) => [...prev, { value: newOption, label: newOption }]);

    setIncomeAccounts((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);

    setIncomeCategories((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  const handleDateChange = (adDate: string, bsDate: string) => {
    setFormValues({ ...formValues, recivedAD: adDate, recivedBS: bsDate });
  };

  const handleSelectChange = (key: string, value: any) => {
    setFormValues((prevData: any) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setFormValues((prevData: any) => ({
        ...prevData,
        file, // Set the selected file in the state
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleEnglishDateChange = (adDate: string) => {
    console.log("Selected English Date (AD):", adDate);
  };

  const handleNepaliDateChange = (bsDate: string) => {
    console.log("Selected Nepali Date (BS):", bsDate);
  };

  const rules = {
    incomeTitle: [{ required: true, message: "Please enter income title!" }],
    incomeAccount: [
      { required: true, message: "Please enter income account!" },
    ],
    incomeCategory: [
      { required: true, message: "Please enter income category!" },
    ],
    incomeAmount: [
      { required: true, message: "Please enter income amount!" },
      {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: "Please enter a valid amount!",
      },
    ],
    dateReceivedAD: [
      { required: true, message: "Please enter income received date (AD)!" },
    ],
    chooseInvestors: [{ required: true, message: "please choose Investors" }],
    paymentMethod: [
      { required: true, message: "Please enter payment method!" },
    ],
    payeeName: [{ required: true, message: "Please enter payment name!" }],
    dateRemainderAD: [
      { required: true, message: "Please enter income remainder date (AD)!" },
    ],
  };

  return (
    <div className="w-full flex flex-col my-2">
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={() => onSubmit(formValues)}
      >
        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
            <InputField
              label="Income Title"
              name="incomeTitle"
              required
              placeholder="Enter First Name"
              onChange={(value) => handleInputChange("incomeTitle", value)}
            />

            <Form.Item
              className="h-[30px]"
              name="incomeAccount"
              label="Income Account"
              rules={rules.incomeAccount}
            >
              <Selects
                label="Income Account"
                placeholder="Select Income Account"
                value={formValues.incomeAccount}
                onChange={(value) => handleSelectChange("incomeAccount", value)}
                options={incomeAccounts}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>

            <Form.Item
              className="h-[30px]"
              name="incomeCategory"
              label="Income Category"
              rules={rules.incomeCategory}
            >
              <Selects
                label="Income Category"
                placeholder="Select Income Category"
                value={formValues.incomeCategory}
                onChange={(value) =>
                  handleSelectChange("incomeCategory", value)
                }
                options={incomeCategories}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>

            <InputField
              label="Income Amount"
              name="incomeAmount"
              type="number"
              required
              placeholder="Enter amount"
              onChange={(value) => handleInputChange("incomeAmount", value)}
            />
          </div>
          <div className="my-2">
            <CalendarPicker
              showEnglishPicker={true}
              showNepaliPicker={true}
              onEnglishDateChange={handleEnglishDateChange}
              onNepaliDateChange={handleNepaliDateChange}
              styles={{ gap: "1.2rem", padding: "0.5rem" }}
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
            <Form.Item
              className="h-[50px]"
              name="chooseInvestors"
              label="Choose Investors"
              rules={rules.chooseInvestors}
            >
              <Selects
                label="Choose Investors"
                placeholder="Choose Investors Types"
                value={formValues.chooseInvestors}
                onChange={(value) =>
                  handleSelectChange("chooseInvestors", value)
                }
                options={chooseInvestors}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>
            <Form.Item
              className="h-[50px]"
              name="paymentMethod"
              label="Payment Method"
              rules={rules.paymentMethod}
            >
              <Selects
                label="Payment Method"
                placeholder="Select Payment Method"
                value={formValues.paymentMethod}
                onChange={(value) => handleSelectChange("paymentMethod", value)}
                options={paymentMethods}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>
            <Form.Item
              className="h-[50px]"
              name="payeeName"
              label="Payee Name"
              rules={rules.payeeName}
            >
              <Selects
                label="Payee Name"
                placeholder="Select Payee Name"
                value={formValues.payeeName}
                onChange={(value) => handleSelectChange("payeeName", value)}
                options={payeeNames}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>
          </div>
          <Form.Item name="file" label="File">
            <FileUploader
              onFileSubmit={handleFileChange}
              onFileValidate={(file) => {
                if (!file) return false;
                const allowedTypes = ["image/png", "image/jpeg"];
                return allowedTypes.includes(file.type);
              }}
              supportedFormats="PNG, JPG"
              height="150px"
              width="720px"
            />
          </Form.Item>

          <InputField
            label="Remarks"
            name="remarks"
            type="textarea"
            //value={formValues.remarks}
            onChange={(value) => handleInputChange("remarks", value)}
          />
        </div>

        <div className="flex bottom-0 justify-end p-4 m-2">
          <Buttons
            color="success"
            label="Submit Income"
            variant=""
            htmlType="submit"
            icon={<FiSave />}
          />
        </div>
      </Form>
    </div>
  );
};

export default AddIncomeForm;
