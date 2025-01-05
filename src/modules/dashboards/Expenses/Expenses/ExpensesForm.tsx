import { useState } from "react";
import {Form} from "antd";
import Buttons from "@components/Button";
import { MdDone } from "react-icons/md";
import dayjs from "dayjs";
import InputField from "@components/ReusableInputs/InputFieldProps";
import FileUploader from "@components/FileUploader";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";
import { convertNepaliToEnglishDigits } from "../../../../../src/utils/dateConversion";
import Selects from "@components/SelectField";
import EnglishDatePicker from "@components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@components/NepaliDatePicker/NepaliDatePicker";

interface expensesFormProps {
  expensesTitle: string;
  expensesAccount: string;
  expensesCategory: string;
  expensesAmount: string;
  dateReceivedAD: string;
  dateReceivedBS: string;
  paymentMethod: string;
  payeeName: string;
  file: File | null;
  remarks: string;
  dateRemainderAD: string;
  expensesFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface expensesRemainderFormProps {
  onSubmit: (data: expensesFormProps) => void;
}

const ExpensesForm: React.FC<expensesRemainderFormProps> = ({ onSubmit }) => {
  const [expensesData, setexpensesData] = useState<expensesFormProps>({
    expensesTitle: "",
    expensesAccount: "",
    expensesCategory: "",
    expensesAmount: "",
    dateReceivedAD: "",
    dateReceivedBS: "",
    paymentMethod: "",
    payeeName: "",
    file: null,
    remarks: "",
    dateRemainderAD: "",
    expensesFrequency: "",
    withInterest: false,
    interestRate: "",
  });

  const [expensesAccounts, setexpensesAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578901", label: "0012356578901" },
  ]);
  const [expensesCategories, setexpensesCategories] = useState([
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
  const handleAddNewOption = (newOption: string) => {
    setPaymentMethods((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setpayeeNames((prev) => [...prev, { value: newOption, label: newOption }]);

    setexpensesAccounts((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setexpensesCategories((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  // const [isModalVisible, setIsModalVisible] = useState(false);
  // const [newOption, setNewOption] = useState("");
  // const [targetSelect, setTargetSelect] = useState("");

  const handleEnglishDateChange = (adDate: any) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");

    const bsDate = ADToBS(formattedDate);
    setexpensesData((prevData) => ({
      ...prevData,
      dateReceivedAD: formattedDate,
      dateReceivedBS: bsDate,
    }));
    console.log("nepali", bsDate);
  };
  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);
    setexpensesData((prevData) => ({
      ...prevData,
      dateReceivedBS: convertedBSDate,
      dateReceivedAD: adDate,
    }));
    console.log("english", adDate);
  };

  const handleDateChange = (date: any) => {
    setexpensesData((prev) => ({
      ...prev,
      dateRemainderAD: date ? date.format("YYYY-MM-DD") : null,
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setexpensesData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSelectChange = (key: string, value: any) => {
    setexpensesData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  // const showAddNewModal = (selectKey: string) => {
  //   setTargetSelect(selectKey);
  //   setNewOption("");
  //   setIsModalVisible(true);
  // };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setexpensesData((prevData: any) => ({
        ...prevData,
        file,
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleSubmit = () => {
    onSubmit(expensesData);
  };
  const rules = {
    expensesTitle: [
      { required: true, message: "Please enter expenses title!" },
    ],
    expensesAccount: [
      { required: true, message: "Please enter expenses account!" },
    ],
    expensesCategory: [
      { required: true, message: "Please enter expenses category!" },
    ],
    expensesAmount: [
      { required: true, message: "Please enter expenses amount!" },
      {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: "Please enter a valid amount!",
      },
    ],
    dateReceivedAD: [
      { required: true, message: "Please enter expenses received date (AD)!" },
    ],
    paymentMethod: [
      { required: true, message: "Please enter payment method!" },
    ],
    payeeName: [{ required: true, message: "Please enter payment name!" }],
    dateRemainderAD: [
      { required: true, message: "Please enter expenses remainder date (AD)!" },
    ],
    expensesFrequency: [
      { required: true, message: "Please enter expenses frequency!" },
    ],
    interestRate: [{ required: true, message: "Please enter interest rate!" }],
  };

  return (
    <div>
      <Form
        name="expenses_remainder_form"
        layout="vertical"
        initialValues={expensesData}
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <div className="grid grid-cols-3 gap-x-4 mb-[2px]">
          <InputField
            label="Expenses Title"
            name="expensesTitle"
            type="text"
            required
            placeholder="Enter Expenses Title"
            onChange={() =>
              handleInputChange("expensesTitle", expensesData.expensesTitle)
            }
          />

          <Form.Item name="expensesAccounts" rules={rules.expensesAccount}>
            <Selects
              label="Expenses Accounts"
              placeholder="Select Expenses Account"
              value={expensesData.expensesAccount}
              onChange={(value) =>
                handleSelectChange("expensesAccounts", value)
              }
              options={expensesAccounts}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>
          <InputField
            label="Expenses Amount"
            name="expensesAmount"
            type="number"
            required
            onChange={(value) => handleInputChange("expensesAmount", value)}
            placeholder="Enter expenses Amount"
          />

<Form.Item rules={rules.dateReceivedAD}>
            <EnglishDatePicker
              label="Received Date (AD)"
              value={expensesData.dateReceivedAD}
              onChange={handleEnglishDateChange}
              required
            />
          </Form.Item>
          <Form.Item>
            <NepaliDatePicker
              label="Received Date (BS)"
              value={expensesData.dateReceivedBS}
              onChange={handleNepaliDateChange}
            required
            />
          </Form.Item>
          <EnglishDatePicker
            label="Remainder Date (AD)"
            value={expensesData.dateRemainderAD}
            onChange={handleDateChange}
            required
        
          />

          <Form.Item name="expensesCategories" rules={rules.expensesCategory}>
            <Selects
              label="Expenses Category"
              placeholder="Select Income Category"
              value={expensesData.expensesCategory}
              onChange={(value) =>
                handleSelectChange("expensesCategory", value)
              }
              options={expensesCategories}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <Form.Item name="paymentMethod" rules={rules.paymentMethod}>
            <Selects
              label="Payment Method"
              placeholder="Select Payment Method"
              value={expensesData.paymentMethod}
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
              value={expensesData.payeeName}
              onChange={(value) => handleSelectChange("payeeName", value)}
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>
          
          
        </div>

        <Form.Item name="file">
          <FileUploader
            label="File"
            onFileSubmit={handleFileChange}
            onFileValidate={(file) => {
              if (!file) return false;
              const allowedTypes = ["image/png", "image/jpeg"];
              return allowedTypes.includes(file.type);
            }}
            supportedFormats="PNG, JPG"
            height="150px"
            width="760px"
            
          />
        </Form.Item>
        <InputField
          label="Remark"
          name="remark"
          onChange={(value) => handleInputChange("remarks", value)}
          type="textarea"
          placeholder="Enter Remarks"
        />

        <div className="flex justify-end bottom-0">
          <Buttons
            color="primary"
            label="Add"
            variant=""
            icon={<MdDone size={15} />}
            htmlType="submit"
          />
        </div>
      </Form>
    </div>
  );
};

export default ExpensesForm;
