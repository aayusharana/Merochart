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

interface ExpenseFormProps {
  expenseTitle: string;
  expenseAccount: string;
  expenseCategory: string;
  expenseAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  isRecurring: boolean;
  expenseFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface ExpenseRemainderFormProps {
  onSubmit: (data: ExpenseFormProps) => void;
  setExpenseRemainderData: any;
  expenseRemainderData: any;
}

const EditExpenseRemainderForm: React.FC<ExpenseRemainderFormProps> = ({
  onSubmit,
  setExpenseRemainderData,
  expenseRemainderData,
}) => {
  const [form] = Form.useForm();

  console.log({expenseRemainderData})

  const [expenseAccounts, setExpenseAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578901", label: "0012356578901" },
  ]);
  const [expenseCategories, setExpenseCategories] = useState([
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
  const [expenseFrequency, setExpenseFrequency] = useState([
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
    setExpenseAccounts((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setExpenseCategories((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setExpenseFrequency((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  const handleDateChange = (date: any) => {
    setExpenseRemainderData((prevData: any) => ({
      ...prevData,
      dateRemainderAD: date,
    }));
  };

  const handleInputFieldChange = (field: string, value: string | number) => {
    setExpenseRemainderData((prevData: any) => ({
      ...prevData,
      [field]: value,
    }));
    console.log(expenseRemainderData);
  };

  const handleCheckboxChange = (e: CheckboxChangeEvent, key: string) => {
    setExpenseRemainderData((prevData: any) => ({
      ...prevData,
      [key]: e.target.checked,
    }));
  };

  const handleSelectChange = (key: string, value: any) => {
    setExpenseRemainderData((prevData: any) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setExpenseRemainderData((prevData: any) => ({
        ...prevData,
        file,
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleSubmit = () => {
    console.log({ expenseRemainderData });
    onSubmit(expenseRemainderData);
  };

  const handleEnglishDateChange = (adDate: any) => {
    const formattedDate = dayjs(adDate).format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);

    setExpenseRemainderData((prevData: any) => ({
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

    setExpenseRemainderData((prevData: any) => ({
      ...prevData,
      dateReceivedBS: convertedBSDate,
      dateReceivedAD: adDate, // Update AD date here
    }));

    console.log("Converted BS Date:", convertedBSDate);
    console.log("Corresponding AD Date:", adDate);
  };

  const rules = {
    expenseTitle: [{ required: true, message: "Please enter income title!" }],
    expenseAccount: [
      { required: true, message: "Please enter income account!" },
    ],
    expenseCategory: [
      { required: true, message: "Please enter income category!" },
    ],
    expenseAmount: [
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
    expenseFrequency: [
      { required: true, message: "Please enter income frequency!" },
    ],
    interestRate: [{ required: true, message: "Please enter interest rate!" }],
  };
  return (
    <>
      <Form
        form={form}
        name="expense_remainder_form"
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <div className="grid grid-cols-3 gap-x-6 ">
          {/* Input Fields */}
          <InputField
            label="Expense Title"
            name="expenseTitle"
            value={expenseRemainderData?.expenseTitle}
            type="text"
            className=""
            onChange={(value) => handleInputFieldChange("expenseTitle", value)}
            placeholder="Enter Expense Title"
            required
          />

          <Form.Item name="expenseAccount" rules={rules.expenseAccount}>
            <Selects
              label="Expense Account"
              placeholder="Select Expense Account"
              value={expenseRemainderData.expenseAccount}
              defaultValue={expenseRemainderData.expenseAccount}
              onChange={(value) => handleSelectChange("expenseAccount", value)}
              options={expenseAccounts}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>

          <Form.Item name="incomeCategory" rules={rules.expenseCategory}>
            <Selects
              label="Expense Category"
              placeholder="Select Expense Category"
              defaultValue={expenseRemainderData.incomeCategory}
              value={expenseRemainderData.incomeCategory}
              onChange={(value) => handleSelectChange("incomeCategory", value)}
              options={expenseCategories}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <InputField
            label="Expense Amount"
            name="expenseAmount"
            type="number"
            className=""
            value={expenseRemainderData.expenseAmount}
            onChange={(value) => handleInputFieldChange("expenseAmount", value)}
            placeholder="Enter Expense Amount"
            required
          />

          <Form.Item rules={rules.dateReceivedAD}>
            <EnglishDatePicker
              label="Received Date (AD)"
              value={expenseRemainderData.dateReceivedAD} // Ensure this reflects state
              onChange={handleEnglishDateChange}
            />
          </Form.Item>

          <Form.Item>
            <NepaliDatePicker
              label="Received Date (BS)"
              value={expenseRemainderData.dateReceivedBS}
              onChange={handleNepaliDateChange}
            />
          </Form.Item>

          <Form.Item name="paymentMethod" rules={rules.paymentMethod}>
            <Selects
              label="Payment Method"
              placeholder="Select Payment Method"
              value={expenseRemainderData.paymentMethod}
              defaultValue={expenseRemainderData.paymentMethod}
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
              defaultValue={expenseRemainderData.payeeName}
              value={expenseRemainderData.payeeName}
              onChange={(value) => handleSelectChange("payeeName", value)}
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <EnglishDatePicker
            label="Remainder Date (AD)"
            value={expenseRemainderData.dateRemainderAD}
            onChange={handleDateChange}
          />
        </div>

        {/* Checkbox Section */}
        <div className="grid grid-cols-4 gap-x-6  items-center mt-4">
          {/* Regular Recurring Expense */}
          <div className="flex items-center">
            <Checkbox
              name="isRecurring"
              checked={expenseRemainderData.isRecurring}
              onChange={(e) => handleCheckboxChange(e, "isRecurring")}
            >
              Regular Recurring Expense
            </Checkbox>
          </div>

          {expenseRemainderData.isRecurring && (
            <Form.Item name="incomeFrequency" rules={rules.expenseFrequency}>
              <Selects
                label="Expense Frequency"
                defaultValue={expenseRemainderData.expenseFrequency}
                placeholder="Select Expense Frequency"
                onChange={(value) =>
                  handleSelectChange("expenseFrequency", value)
                }
                options={expenseCategories}
                required
              />
            </Form.Item>
          )}

          {/* With Interest */}
          <div className="flex items-center">
            <Checkbox
              name="withInterest"
              checked={expenseRemainderData.withInterest}
              onChange={(e) => handleCheckboxChange(e, "withInterest")}
            >
              With Interest
            </Checkbox>
          </div>

          {expenseRemainderData.withInterest && (
            <InputField
              name="interestRate"
              label="Interest Rate (%)"
              value={expenseRemainderData.interestRate}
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
              expenseRemainderData?.file != null &&
              expenseRemainderData?.file.name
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
            value={expenseRemainderData.remarks}
            type="textarea"
            className=""
            onChange={(value) => handleInputFieldChange("remarks", value)}
            placeholder="Remarks"
          />
        </div>

        
      </Form>
    </>
  );
};

export default EditExpenseRemainderForm;


