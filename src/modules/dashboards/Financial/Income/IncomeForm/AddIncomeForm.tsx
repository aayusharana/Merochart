import React, { useState } from "react";
import { Form } from "antd";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import FileUploader from "@/shared/components/FileUploader";
import SelectField from "@/shared/components/SelectField";
import Buttons from "@/shared/components/Button";
import { FiSave } from "react-icons/fi";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";
import dayjs from "dayjs";
import { convertNepaliToEnglishDigits } from "../../../../../../src/utils/dateConversion";
import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@/shared/components/NepaliDatePicker/NepaliDatePicker";

interface AddIncomeFormProps {
  // onCancel: () => void;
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

  const [adDate, setAdDate] = useState<Record<string, any>>({});
  const [bsDate, setBsDate] = useState<Record<string, any>>({});

  const handleInputChange = (name: any, value: any) => {
    setFormValues({
      ...formValues,
      [name]: value,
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
        file,
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleEnglishDateChange = (adDate: any) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);

    setAdDate({ adDate: formattedDate, bsDate });
    setFormValues((prevData: any) => ({
      ...prevData,
      adDate: formattedDate,
      bsDate,
    }));
  };

  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);

    setBsDate({ adDate, bsDate: convertedBSDate });
    setFormValues((prevData: any) => ({
      ...prevData,
      adDate,
      bsDate: convertedBSDate,
    }));

    console.log("Updated Form Values:", { adDate, bsDate: convertedBSDate });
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

  const handlechangeInput = (e: any) => {
    setFormValues({
      ...formValues,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full flex flex-col my-2">
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={() => onSubmit(formValues)}
      >
        <div className="px-2">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4">
            <InputField
              type="text"
              label="Income Title"
              name="incomeTitle"
              className=""
              value={formValues.incomeTitle}
              required
              placeholder="Enter First Name"
              onChange={(value: any) => handleInputChange("incomeTitle", value)}
            />

            <Form.Item name="incomeAccount" rules={rules.incomeAccount}>
              <SelectField
                label="Income Account"
                name="incomeAccount"
                placeholder="Select Income Account"
                value={formValues.incomeAccount}
                onChange={(value) => handleSelectChange("incomeAccount", value)}
                options={incomeAccounts}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>

            <Form.Item name="incomeCategory" rules={rules.incomeCategory}>
              <SelectField
                label="Income Category"
                placeholder="Select Income Category"
                value={formValues.incomeCategory}
                onChange={(value) =>
                  handleSelectChange("incomeCategory", value)
                }
                options={incomeCategories}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>

            <InputField
              label="Income Amount"
              name="incomeAmount"
              type="number"
              className=""
              required
              value={formValues.incomeAmount}
              placeholder="Enter amount"
              onChange={(value: any) =>
                handleInputChange("incomeAmount", value)
              }
            />

            <Form.Item>
              <EnglishDatePicker
                label="Received Date (AD)"
                value={formValues.adDate}
                onChange={handleEnglishDateChange}
              />
            </Form.Item>

            <Form.Item>
              <NepaliDatePicker
                label="Received Date (BS)"
                value={formValues.bsDate}
                onChange={handleNepaliDateChange}
              />
            </Form.Item>

            <Form.Item name="chooseInvestors" rules={rules.chooseInvestors}>
              <SelectField
                label="Choose Investors"
                placeholder="Choose Investors Types"
                value={formValues.chooseInvestors}
                onChange={(value) =>
                  handleSelectChange("chooseInvestors", value)
                }
                options={chooseInvestors}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>
            <Form.Item name="paymentMethod" rules={rules.paymentMethod}>
              <SelectField
                label="Payment Method"
                placeholder="Select Payment Method"
                value={formValues.paymentMethod}
                onChange={(value) => handleSelectChange("paymentMethod", value)}
                options={paymentMethods}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>
            <Form.Item name="payeeName" rules={rules.payeeName}>
              <SelectField
                label="Payee Name"
                placeholder="Select Payee Name"
                value={formValues.payeeName}
                onChange={(value) => handleSelectChange("payeeName", value)}
                options={payeeNames}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>
          </div>
          <Form.Item name="file">
            <FileUploader
              label="file"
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
            value={formValues.remarks}
            className=""
            onChange={(value: any) => handleInputChange("remarks", value)}
          />
        </div>

        <div className="flex bottom-0 justify-end mb-[-15px]">
          <Buttons
            type="submit"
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
