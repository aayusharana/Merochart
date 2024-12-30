import React, { useState } from "react";
import { Form } from "antd";
import InputField from "@components/ReusableInputs/InputFieldProps";
import FileUploader from "@components/FileUploader";
import SelectField from "@components/SelectField";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";
import dayjs from "dayjs";
import { convertNepaliToEnglishDigits } from "../../../../../../src/utils/dateConversion";
import EnglishDatePicker from "@components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@components/NepaliDatePicker/NepaliDatePicker";

interface EditIncomeFormProps {
  onCancel: () => void;
  onSubmit: (values: any) => void;
  initialValues: any;
  editValue: any;
  setEditValue: any;
}

const EditIncomeForm: React.FC<EditIncomeFormProps> = ({
  onSubmit,
  initialValues,
  editValue,
  setEditValue,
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
    { value: "DEF", label: "DEF" },
  ]);

  let options = [
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578902", label: "0012356578902" },
  ];

  const [incomeAccounts, setIncomeAccounts] = useState([
    { value: "0125437873498", label: "0125437873498" },
    { value: "0012356578901", label: "0012356578901" },
    { value: "0012356578902", label: "0012356578902" },
  ]);

  const [adDate, setAdDate] = useState<Record<string, any>>({});
  const [bsDate, setBsDate] = useState<Record<string, any>>({});

  const handleInputChange = (name: any, value: any) => {
    setEditValue({
      ...editValue,
      [name]: value,
    });
  };
  console.log("edited file", editValue?.file.name);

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
  const handleSelectChange = (field: any, value: any) => {
    console.log("select 111", value);

    setEditValue((prevData: any) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setEditValue((prevData: any) => ({
        ...prevData,
        file,
      }));
    }
  };

  const handleEnglishDateChange = (adDate: any) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);

    setAdDate({ adDate: formattedDate, bsDate });
    setEditValue((prevData: any) => ({
      ...prevData,
      adDate: formattedDate,
      bsDate,
    }));
  };

  const handleNepaliDateChange = (bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);

    setBsDate({ adDate, bsDate: convertedBSDate });
    setEditValue((prevData: any) => ({
      ...prevData,
      adDate,
      bsDate: convertedBSDate,
    }));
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

  console.log("initial datasss", initialValues.file.name);

  return (
    <div className="w-full flex flex-col my-2">
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={() => onSubmit(editValue)}
      >
        <div className="px-2">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-x-4">
            <InputField
              label="Income Title"
              name="incomeTitle"
              className=""
              required
              value={editValue?.incomeTitle}
              placeholder="Enter First Name"
              onChange={(value: any) => handleInputChange("incomeTitle", value)}
            />

            <Form.Item rules={rules.incomeAccount}>
              <SelectField
                label="Income Account"
                name="incomeAccount"
                placeholder="Select Income Account"
                value="0012356578901"
                defaultValue="0012356578901"
                onChange={(value) => handleSelectChange("incomeAccount", value)}
                options={options}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>

            <Form.Item rules={rules.incomeCategory}>
              <SelectField
                label="Income Category"
                name="incomeCategory"
                placeholder="Select Income Category"
                value={editValue?.incomeCategory}
                defaultValue={initialValues?.incomeCategory}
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
              value={editValue?.incomeAmount}
              className=""
              required
              placeholder="Enter amount"
              onChange={(value: any) =>
                handleInputChange("incomeAmount", value)
              }
            />

            <Form.Item>
              <EnglishDatePicker
                label="Received Date (AD)"
                value={editValue?.adDate}
                onChange={handleEnglishDateChange}
              />
            </Form.Item>

            <Form.Item>
              <NepaliDatePicker
                label="Received Date (BS)"
                value={editValue?.bsDate}
                onChange={handleNepaliDateChange}
              />
            </Form.Item>

            <Form.Item name="chooseInvestors" rules={rules.chooseInvestors}>
              <SelectField
                label="Choose Investors"
                name="chooseInvestors"
                placeholder="Choose Investors Types"
                value={editValue?.chooseInvestors}
                defaultValue={initialValues?.chooseInvestors}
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
                name="paymentMethod"
                placeholder="Select Payment Method"
                value={editValue?.paymentMethod}
                defaultValue={initialValues?.paymentMethod}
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
                name="payeeName"
                placeholder="Select Payee Name"
                value={editValue?.payeeName}
                defaultValue={initialValues?.payeeName}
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
              name={editValue?.file.name}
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
            value={editValue?.remarks}
            className=""
            onChange={(value: any) => handleInputChange("remarks", value)}
          />
        </div>
      </Form>
    </div>
  );
};

export default EditIncomeForm;
