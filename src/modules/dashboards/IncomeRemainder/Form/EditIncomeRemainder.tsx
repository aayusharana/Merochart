import { useState } from "react";
import { Form, Checkbox } from "antd";
import Buttons from "@components/Button";
import dayjs from "dayjs";
import { CheckboxChangeEvent } from "antd/es/checkbox";
import { FiSave } from "react-icons/fi";
import Selects from "@components/SelectField";
import FileUploader from "@components/FileUploader";
import InputField from "@components/ReusableInputs/InputFieldProps";
import EnglishDatePicker from "@components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@components/NepaliDatePicker/NepaliDatePicker";
import { convertNepaliToEnglishDigits } from "../../../../../src/utils/dateConversion";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";

interface IncomeFormProps {
  incomeTitle: string;
  incomeAccount: string;
  incomeCategory: string;
  incomeAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  incomeFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface IncomeRemainderFormProps {
  onSubmit: (data: IncomeFormProps) => void;
  setIncomeRemainderData: any;
  incomeRemainderData: any;
}

const EditIncomeRemainderForm: React.FC<IncomeRemainderFormProps> = ({
  onSubmit,
  setIncomeRemainderData,
  incomeRemainderData,
}) => {
  const [form] = Form.useForm();

  console.log({incomeRemainderData})

  const [incomeAccounts, setIncomeAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578901", label: "0012356578901" },
  ]);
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
  const [payeeNames, setpayeeNames] = useState([
    { value: "ABC", label: "ABC" },
    { value: "XYZ", label: "XYZ" },
    { value: "DEF", label: "DEF" },
  ]);
  const [incomeFrequency, setincomeFrequency] = useState([
    { value: "Daily", label: "Daily" },
    { value: "Weekly", label: "Weekly" },
    { value: "Monthly", label: "Monthly" },
    { value: "Quarterly", label: "Quarterly" },
    { value: "Yearly", label: "Yearly" },
  ]);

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
    setincomeFrequency((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  const handleDateChange = (date: any) => {
    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      dateRemainderAD: date,
    }));
  };

  const handleInputFieldChange = (field: string, value: string | number) => {
    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      [field]: value,
    }));
    console.log(incomeRemainderData);
  };

  const handleCheckboxChange = (e: CheckboxChangeEvent, key: string) => {
    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      [key]: e.target.checked,
    }));
  };

  const handleSelectChange = (key: string, value: any) => {
    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setIncomeRemainderData((prevData: any) => ({
        ...prevData,
        file,
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleSubmit = () => {
    console.log({ incomeRemainderData });
    onSubmit(incomeRemainderData);
  };

  const handleEnglishDateChange = (adDate: any) => {
    const formattedDate = dayjs(adDate).format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);

    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      dateReceivedAD: formattedDate,
      dateReceivedBS: bsDate,
    }));
    console.log("Updated AD Date:", formattedDate);
    console.log("Converted BS Date:", bsDate);
  };

  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);

    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      dateReceivedBS: convertedBSDate,
      dateReceivedAD: adDate, // Update AD date here
    }));

    console.log("Converted BS Date:", convertedBSDate);
    console.log("Corresponding AD Date:", adDate);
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
    paymentMethod: [
      { required: true, message: "Please enter payment method!" },
    ],
    payeeName: [{ required: true, message: "Please enter payment name!" }],
    dateRemainderAD: [
      { required: true, message: "Please enter income remainder date (AD)!" },
    ],
    incomeFrequency: [
      { required: true, message: "Please enter income frequency!" },
    ],
    interestRate: [{ required: true, message: "Please enter interest rate!" }],
  };
  return (
    <>
      <Form
        form={form}
        name="income_remainder_form"
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <div className="grid grid-cols-4 gap-x-6 ">
          {/* Input Fields */}
          <InputField
            label="Income Title"
            name="incomeTitle"
            value={incomeRemainderData?.incomeTitle}
            type="text"
            className=""
            onChange={(value) => handleInputFieldChange("incomeTitle", value)}
            placeholder="Enter Income Title"
            required
          />

          <Form.Item name="incomeAccount" rules={rules.incomeAccount}>
            <Selects
              label="Income Account"
              placeholder="Select Income Account"
              value={incomeRemainderData.incomeAccount}
              defaultValue={incomeRemainderData.incomeAccount}
              onChange={(value) => handleSelectChange("incomeAccount", value)}
              options={incomeAccounts}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>

          <Form.Item name="incomeCategory" rules={rules.incomeCategory}>
            <Selects
              label="Income Category"
              placeholder="Select Income Category"
              defaultValue={incomeRemainderData.incomeCategory}
              value={incomeRemainderData.incomeCategory}
              onChange={(value) => handleSelectChange("incomeCategory", value)}
              options={incomeCategories}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <InputField
            label="Income Amount"
            name="incomeAmount"
            type="number"
            className=""
            value={incomeRemainderData.incomeAmount}
            onChange={(value) => handleInputFieldChange("incomeAmount", value)}
            placeholder="Enter Income Amount"
            required
          />

          <Form.Item rules={rules.dateReceivedAD}>
            <EnglishDatePicker
              label="Received Date (AD)"
              value={incomeRemainderData.dateReceivedAD} // Ensure this reflects state
              onChange={handleEnglishDateChange}
            />
          </Form.Item>

          <Form.Item>
            <NepaliDatePicker
              label="Received Date (BS)"
              value={incomeRemainderData.dateReceivedBS}
              onChange={handleNepaliDateChange}
            />
          </Form.Item>

          <Form.Item name="paymentMethod" rules={rules.paymentMethod}>
            <Selects
              label="Payment Method"
              placeholder="Select Payment Method"
              value={incomeRemainderData.paymentMethod}
              defaultValue={incomeRemainderData.paymentMethod}
              onChange={(value) => handleSelectChange("paymentMethod", value)}
              options={paymentMethods}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <Form.Item name="payeeName" rules={rules.payeeName}>
            <Selects
              label="Payee Name"
              placeholder="Select Payee Name"
              defaultValue={incomeRemainderData.payeeName}
              value={incomeRemainderData.payeeName}
              onChange={(value) => handleSelectChange("payeeName", value)}
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <EnglishDatePicker
            label="Remainder Date (AD)"
            value={incomeRemainderData.dateRemainderAD}
            onChange={handleDateChange}
          />
        </div>

        {/* Checkbox Section */}
        <div className="grid grid-cols-4 gap-x-6  items-center mt-4">
          {/* Regular Recurring Income */}
          <div className="flex items-center">
            <Checkbox
              name="isRecurring"
              checked={incomeRemainderData.isRecurring}
              onChange={(e) => handleCheckboxChange(e, "isRecurring")}
            >
              Regular Recurring Income
            </Checkbox>
          </div>

          {incomeRemainderData.isRecurring && (
            <Form.Item name="incomeFrequency" rules={rules.incomeFrequency}>
              <Selects
                label="Income Frequency"
                defaultValue={incomeRemainderData.incomeFrequency}
                placeholder="Select Income Frequency"
                onChange={(value) =>
                  handleSelectChange("incomeFrequency", value)
                }
                options={incomeCategories}
                required
              />
            </Form.Item>
          )}

          {/* With Interest */}
          <div className="flex items-center">
            <Checkbox
              name="withInterest"
              checked={incomeRemainderData.withInterest}
              onChange={(e) => handleCheckboxChange(e, "withInterest")}
            >
              With Interest
            </Checkbox>
          </div>

          {incomeRemainderData.withInterest && (
            <InputField
              name="interestRate"
              label="Interest Rate (%)"
              value={incomeRemainderData.interestRate}
              type="number"
              className=""
              onChange={(value) =>
                handleInputFieldChange("interestRate", value)
              }
              placeholder="Enter Interest Rate"
              required
            />
          )}
        </div>

        {/* File Upload and Remarks */}
        <div className="w-full mt-6 space-y-6">
          <FileUploader
            label="Attach File"
            name={
              incomeRemainderData?.file != null &&
              incomeRemainderData?.file.name
            }
            onFileSubmit={handleFileChange}
            onFileValidate={(file) => {
              if (!file) return false;
              const allowedTypes = ["image/png", "image/jpeg"];
              return allowedTypes.includes(file.type);
            }}
            supportedFormats="PNG, JPG"
            height="150px"
            width="750px"
          />

          <InputField
            name="remarks"
            label="Remarks"
            value={incomeRemainderData.remarks}
            type="textarea"
            className=""
            onChange={(value) => handleInputFieldChange("remarks", value)}
            placeholder="Remarks"
          />
        </div>

        <div className="flex justify-end mt-6">
          <Buttons
            color="primary"
            label="Submit Income Remainder"
            variant=""
            type="submit"
            icon={<FiSave />}
            onClick={handleSubmit}
          />
        </div>
      </Form>
    </>
  );
};

export default EditIncomeRemainderForm;


