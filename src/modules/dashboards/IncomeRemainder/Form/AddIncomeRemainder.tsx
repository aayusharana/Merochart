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
import { convertNepaliToEnglishDigits } from "../../../../utils/dateConversion";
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
  incomeRemainderData: any;
  setIncomeRemainderData: any;
}

const IncomeRemainderForm: React.FC<IncomeRemainderFormProps> = ({
  onSubmit,
  incomeRemainderData,
  setIncomeRemainderData,
}) => {
  const [form] = Form.useForm();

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
    console.log(incomeRemainderData);
    onSubmit(incomeRemainderData);
  };

  const handleEnglishDateChange = (adDate: any) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);
    setIncomeRemainderData((prevData: any) => ({
      ...prevData,
      dateReceivedAD: formattedDate,
      dateReceivedBS: bsDate,
    }));
  };

  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate); // Converts Nepali digits to English
    const adDate = BSToAD(convertedBSDate); // Converts BS to AD

    // Update both BS and AD dates in the state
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
<<<<<<< HEAD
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
=======
    dateReceivedAD: [{ required: true, message: 'Please enter income received date (AD)!' }],
    paymentMethod: [{ required: true, message: 'Please enter payment method!' }],
    payeeName: [{ required: true, message: 'Please enter payment name!' }],
    dateRemainderAD: [{ required: true, message: 'Please enter income remainder date (AD)!' }],
    incomeFrequency: [{ required: true, message: 'Please enter income frequency!' }],
    interestRate: [{ required: true, message: 'Please enter interest rate!' }],
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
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
            type="text"
<<<<<<< HEAD
            onChange={(value) => handleInputFieldChange("incomeTitle", value)}
=======
            onChange={(value) => handleInputFieldChange('incomeTitle', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
            placeholder="Enter Income Title"
            required
          />

          <Form.Item name="incomeAccount" rules={rules.incomeAccount}>
            <Selects
              label="Income Account"
              placeholder="Select Income Account"
              value={incomeRemainderData.incomeAccount}
<<<<<<< HEAD
              onChange={(value) => handleSelectChange("incomeAccount", value)}
=======
              onChange={(value) => handleSelectChange('incomeAccount', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
              options={incomeAccounts}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <Form.Item name="incomeCategory" rules={rules.incomeCategory}>
            <Selects
              label="Income Category"
              placeholder="Select Income Category"
              value={incomeRemainderData.incomeCategory}
<<<<<<< HEAD
              onChange={(value) => handleSelectChange("incomeCategory", value)}
=======
              onChange={(value) => handleSelectChange('incomeCategory', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
              options={incomeCategories}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <InputField
            label="Income Amount"
            name="incomeAmount"
            type="number"
<<<<<<< HEAD
            onChange={(value) => handleInputFieldChange("incomeAmount", value)}
=======
            onChange={(value) => handleInputFieldChange('incomeAmount', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
            placeholder="Enter Income Amount"
            required
          />

          <Form.Item name="dateReceivedAD" rules={rules.dateReceivedAD}>
            <EnglishDatePicker
              label="Received Date (AD)"
              value={incomeRemainderData.dateReceivedAD}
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
<<<<<<< HEAD
              onChange={(value) => handleSelectChange("paymentMethod", value)}
=======
              onChange={(value) => handleSelectChange('paymentMethod', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
              options={paymentMethods}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>

          <Form.Item name="payeeName" rules={rules.payeeName}>
            <Selects
              label="Payee Name"
              placeholder="Select Payee Name"
              value={incomeRemainderData.payeeName}
<<<<<<< HEAD
              onChange={(value) => handleSelectChange("payeeName", value)}
=======
              onChange={(value) => handleSelectChange('payeeName', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <EnglishDatePicker
            label="Remainder Date (AD)"
            value={incomeRemainderData.dateRemainderAD}
            onChange={handleDateChange}
<<<<<<< HEAD
            className="bg-black"
=======
            className='bg-black'
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
          />
        </div>

        {/* Checkbox Section */}
        <div className="grid grid-cols-4 gap-x-6  items-center mt-4">
          {/* Regular Recurring Income */}
          <div className="flex items-center">
            <Checkbox
              name="isRecurring"
              checked={incomeRemainderData.isRecurring}
<<<<<<< HEAD
              onChange={(e) => handleCheckboxChange(e, "isRecurring")}
=======
              onChange={(e) => handleCheckboxChange(e, 'isRecurring')}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
            >
              Regular Recurring Income
            </Checkbox>
          </div>

          {incomeRemainderData.isRecurring && (
            <Form.Item name="incomeFrequency" rules={rules.incomeFrequency}>
              <Selects
                label="Income Frequency"
                placeholder="Select Income Frequency"
<<<<<<< HEAD
                onChange={(value) =>
                  handleSelectChange("incomeFrequency", value)
                }
=======
                onChange={(value) => handleSelectChange('incomeFrequency', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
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
<<<<<<< HEAD
              onChange={(e) => handleCheckboxChange(e, "withInterest")}
=======
              onChange={(e) => handleCheckboxChange(e, 'withInterest')}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
            >
              With Interest
            </Checkbox>
          </div>

          {incomeRemainderData.withInterest && (
            <InputField
              name="interestRate"
              label="Interest Rate (%)"
              type="number"
<<<<<<< HEAD
              onChange={(value) =>
                handleInputFieldChange("interestRate", value)
              }
=======
              onChange={(value) => handleInputFieldChange('interestRate', value)}
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
              placeholder="Enter Interest Rate"
              required
            />
          )}
        </div>

        {/* File Upload and Remarks */}
        <div className="w-full mt-6 space-y-6">
          <FileUploader
<<<<<<< HEAD
            label="Attach File"
=======

            label="file"
>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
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
        </div>

<<<<<<< HEAD
=======
        {/* File Upload and Remarks */}
        <div className="w-full mt-6 space-y-6">
          <FileUploader
            label='Attach File'
            onFileSubmit={handleFileChange}
            onFileValidate={(file) => {
              if (!file) return false;
              const allowedTypes = ['image/png', 'image/jpeg'];
              return allowedTypes.includes(file.type);
            }}
            supportedFormats="PNG, JPG"
            height="150px"
            width="750px"
          />

>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6
          <InputField
            name="remarks"
            label="Remarks"
            type="textarea"
<<<<<<< HEAD
            onChange={(value) => handleInputFieldChange("remarks", value)}
            placeholder="Remarks"
          />
        </div>
=======
            onChange={(value) => handleInputFieldChange('remarks', value)}
            placeholder="Remarks"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end mt-6">
          <Buttons
            color="primary"
            label="Submit Income Remainder"
            variant=""
            htmlType="submit"
            icon={<FiSave />}
          />
        </div>
      </Form>

>>>>>>> 497e3c66cd4181475770c6db8e66908564a6f2b6

        {/* Submit Button */}
        <div className="flex justify-end mt-6">
          <Buttons
            color="primary"
            label="Submit Income Remainder"
            variant=""
            htmlType="submit"
            icon={<FiSave />}
          />
        </div>
      </Form>
    </>
  );
};

export default IncomeRemainderForm;
