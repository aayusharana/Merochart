import { useState } from "react";
import { Input, Select, Modal, Form, DatePicker } from "antd";
import dayjs from "dayjs";
import { MdDone } from "react-icons/md";
import Buttons from "@components/Button";
import FileUploader from "@components/FileUploader";
import CustomCheckbox from "@components/ReusableCheckbox/CustomCheckbox";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";
import { convertNepaliToEnglishDigits } from "../../../../../src/utils/dateConversion";
import EnglishDatePicker from "@components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@components/NepaliDatePicker/NepaliDatePicker";
import Selects from "@components/SelectField";
import InputField from "@components/ReusableInputs/InputFieldProps";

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
  isRecurring: boolean;
  expensesFrequency: string;
  withInterest: boolean;
  interestRate: string;
}

interface expensesRemainderFormProps {
  onSubmit: (data: expensesFormProps) => void;
}

const ReminderForm: React.FC<expensesRemainderFormProps> = ({ onSubmit }) => {
  const [form] = Form.useForm();

  const [expensesRemainderData, setexpensesRemainderData] =
    useState<expensesFormProps>({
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
      isRecurring: false,
      expensesFrequency: "",
      withInterest: false,
      interestRate: "",
    });

  const [expensesAccounts, setExpensesAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012323242432", label: "0012323242432" },
  ]);
  const [expensesCategories, setExpensesCategories] = useState([
    { value: "cash", label: "cash" },
    { value: "bank", label: "bank" },
    { value: "investment", label: "investment" },
  ]);
  const [paymentMethods, setPaymentMethods] = useState([
    { value: "credit_card", label: "Credit Card" },
    { value: "paypal", label: "PayPal" },
    { value: "cheque", label: "Cheque" },
    { value: "bank_transfer", label: "Bank Transfer" },
    { value: "phone_pay", label: "Phone Pay" },
  ]);
  const [payeeNames, setPayeeNames] = useState([
    { value: "ABC", label: "ABC" },
    { value: "XYZ", label: "XYZ" },
    { value: "DEF", label: "DEF" },
  ]);
  const [expensesFrequency, setExpensesFrequency] = useState([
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
    setPayeeNames((prev) => [
      ...prev, 
      { value: newOption, label: newOption 

      }]);

    setExpensesAccounts((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setExpensesCategories((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
    setExpensesFrequency((prev) => [
      ...prev,
      { value: newOption, label: newOption },
    ]);
  };

  // const [ setIsModalVisible] = useState(false);
  // const [setNewOption] = useState("");
  // const [setTargetSelect] = useState("");

  const handleEnglishDateChange = (adDate: any) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");

    const bsDate = ADToBS(formattedDate);
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      dateReceivedAD: formattedDate,
      dateReceivedBS: bsDate,
    }));
    console.log("nepali", bsDate);
  };

  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      dateReceivedBS: convertedBSDate,
      dateReceivedAD: adDate,
    }));
    console.log("english", adDate);
  };
  const handleDateChange = (date: any) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      dateRemainderAD: date
    }));
  };


  const handleInputChange = (name: string, value: string | number) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };
  const handleChange = (
    checked: boolean,
    field: "isRecurring" | "withInterest"
  ) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [field]: checked,
    }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  // const showAddNewModal = (selectKey: string) => {
  //   setTargetSelect(selectKey);
  //   setNewOption("");
  //   setIsModalVisible(true);
  // };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setexpensesRemainderData((prevData: any) => ({
        ...prevData,
        file,
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleSubmit = () => {
    console.log(expensesRemainderData);

    onSubmit(expensesRemainderData);
  };
  const rules = {
    expensesAccount: [
      { required: true, message: "Please enter expenses account!" },
    ],
    expensesCategory: [
      { required: true, message: "Please enter expenses category!" },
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
        form={form}
        name="expenses_remainder_form"
        layout="vertical"
        requiredMark={false}
        initialValues={{ dateRemainderAD: null }}
        onFinish={handleSubmit}
      >
        <div className="grid grid-cols-3 gap-x-4 ">
          <InputField
            label="Expenses Title"
            name="expensesTitle"
            type="text"
            required
            onChange={(value) => handleInputChange("expensesTitle", value)}
            placeholder="Enter Expenses Title"
          />
          <Form.Item name="expensesAccounts" rules={rules.expensesAccount}>
            <Selects
              label="Expenses Accounts"
              placeholder="Select Expenses Account"
              value={expensesRemainderData.expensesAccount}
              onChange={(value) =>
                handleSelectChange("expensesAccounts", value)
              }
              options={expensesAccounts}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              required
            />
          </Form.Item>
           <Form.Item name="expensesCategories" rules={rules.expensesCategory}>
            <Selects
              label="Expenses Category"
              placeholder="Select Income Category"
              value={expensesRemainderData.expensesCategory}
              onChange={(value) =>
                handleSelectChange("expensesCategory", value)
              }
              options={expensesCategories}
              onAddNewOption={handleAddNewOption}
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
              value={expensesRemainderData.dateReceivedAD}
              onChange={handleEnglishDateChange}
              required
            />
          </Form.Item>

          <Form.Item>
            <NepaliDatePicker
              label="Received Date (BS)"
              value={expensesRemainderData.dateReceivedBS}
              onChange={handleNepaliDateChange}
              required
            />
          </Form.Item>

          <Form.Item name="paymentMethod" rules={rules.paymentMethod}>
            <Selects
              label="Payment Method"
              placeholder="Select Payment Method"
              value={expensesRemainderData.paymentMethod}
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
              value={expensesRemainderData.payeeName}
              onChange={(value) => handleSelectChange("payeeName", value)}
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              required
            />
          </Form.Item>

          <EnglishDatePicker
            label="Remainder Date (AD)"
            value={expensesRemainderData.dateRemainderAD}
            onChange={handleDateChange}
          />
        </div>
        <div className="grid grid-cols-2 gap-x-4">
          <Form.Item>
            <CustomCheckbox
              label="isRecurring"
              checked={expensesRemainderData.isRecurring}
              onChange={(e) => handleChange(e, "isRecurring")}
              className={"font-semibold"}
            />
          </Form.Item>
          {expensesRemainderData.isRecurring && (
            <Form.Item name="expensesFrequency" rules={rules.expensesFrequency}>
              <Selects
                label="Expenses Frequency"
                placeholder="Select Expenses Frequency"
                onChange={(value) =>
                  handleSelectChange("expensesFrequency", value)
                }
                options={expensesFrequency}
                required
              />
            </Form.Item>
          )}

          <Form.Item>
            <CustomCheckbox
              label="withinterest"
              checked={expensesRemainderData.withInterest}
              onChange={(e) => handleChange(e, "withInterest")}
              className={"font-semibold"}
            />
          </Form.Item>

          {expensesRemainderData.withInterest && (
            <InputField
              label="Interest Rate (%)"
              name="interestRate"
              type="number"
              placeholder="Select Interest Rate"
              onChange={(value) => handleInputChange("interestRate", value)}
              required
            />
          )}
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
          type="textarea"
          placeholder="Enter Remarks"
          onChange={(value) => handleInputChange("remark", value)}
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

export default ReminderForm;
