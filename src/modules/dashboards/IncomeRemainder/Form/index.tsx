import { useState } from 'react';
import { Form, Checkbox} from 'antd';
import Buttons from '@components/Button';
import DatePickers from '@components/DatePicker/DateRange';
import dayjs from 'dayjs';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import { FiSave } from 'react-icons/fi';
//import { convertToBS } from '@components/DateConversion';
import Selects from '@components/SelectField';
import FileUploader from '@components/FileUploader';
import InputField from '@components/ReusableInputs/InputFieldProps';
import EnglishDatePicker from '@components/EnglishDatePicker/EnglishDatePicker';
import CalendarPicker from '@components/CalendarPicker/CalendarPicker';
import NepaliDatePicker from '@components/NepaliDatePicker/NepaliDatePicker';
import { adToBs, bsToAd } from '../../../../../src/utils/dateConversion';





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
}

const IncomeRemainderForm: React.FC<IncomeRemainderFormProps> = ({ onSubmit }) => {
  const [form] = Form.useForm();
  const [incomeRemainderData, setIncomeRemainderData] = useState<IncomeFormProps>({
    incomeTitle: '',
    incomeAccount: '',
    incomeCategory: '',
    incomeAmount: '',
    dateReceivedAD: '',
    dateReceivedBS: '',
    paymentMethod: '',
    payeeName: '',
    file: null,
    remarks: '',
    dateRemainderAD: '',
    isRecurring: false,
    incomeFrequency: '',
    withInterest: false,
    interestRate: '',

  });

  const [incomeAccounts, setIncomeAccounts] = useState([
    { value: '0125437873498', label: '0125437873498' },
    { value: '0012356578901', label: '0012356578901' },
    { value: '0012356578901', label: '0012356578901' },
  ]);
  const [incomeCategories, setIncomeCategories] = useState([
    { value: 'Cash', label: 'Cash' },
    { value: 'Bank', label: 'Bank' },
    { value: 'Investment', label: 'Investment' },
  ]);
  //const [paymentMethods, setPaymentMethods] = useState(['Cheque', 'Bank Transfer', 'PhonePay', 'ESewa']);
  const [paymentMethods, setPaymentMethods] = useState([
    { value: 'credit_card', label: 'Credit Card' },
    { value: 'paypal', label: 'PayPal' },
    { value: 'cheque', label: 'Cheque' },
    { value: 'bank_transfer', label: 'Bank Transfer' },
    { value: 'phone_pay', label: 'Phone Pay' },

  ]);
  const [payeeNames, setpayeeNames] = useState([
    { value: 'ABC', label: 'ABC' },
    { value: 'XYZ', label: 'XYZ' },
    { value: 'DEF', label: 'DEF' },
  ]);
  const [incomeFrequency, setincomeFrequency] = useState([
    { value: 'Daily', label: 'Daily' },
    { value: 'Weekly', label: 'Weekly' },
    { value: 'Monthly', label: 'Monthly' },
    { value: 'Quarterly', label: 'Quarterly' },
    { value: 'Yearly', label: 'Yearly' },
  ]);


  const handleAddNewOption = (newOption: string) => {
    setPaymentMethods((prev) => [
      ...prev, { value: newOption, label: newOption }]);
    setpayeeNames((prev) => [
      ...prev, { value: newOption, label: newOption }]);
    setIncomeAccounts((prev) => [
      ...prev, { value: newOption, label: newOption }]);
    setIncomeCategories((prev) => [
      ...prev, { value: newOption, label: newOption }]);
    setincomeFrequency((prev) => [
      ...prev, { value: newOption, label: newOption }]);
  };

  // const handleEnglishDateChange = (date: any) => {
  //   const bsDate = convertToBS(date);
  //   setIncomeRemainderData((prevData) => ({
  //     ...prevData,
  //     dateReceivedAD: date ? date.format('MM-DD-YYYY') : 'N/A',
  //     dateReceivedBS: bsDate,
  //   }));
  // };
  const handleDateChange = (date: any) => {
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      dateRemainderAD: date
    }));
  };

  const handleInputFieldChange = (field: string, value: string | number) => {
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: CheckboxChangeEvent, key: string) => {
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      [key]: e.target.checked,
    }));
  };

  const handleSelectChange = (key: string, value: any) => {
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputFieldElement>) => {
  //   const file = e.target.files?.[0] || null; // Get the file or fallback to null
  //   setIncomeRemainderData((prevData) => ({
  //     ...prevData,
  //     file: file,
  //   }));
  // };

  const handleFileChange = async (file: File | null) => {
    if (file) {
      setIncomeRemainderData((prevData) => ({
        ...prevData,
        file, // Set the selected file in the state
      }));
      console.log("File uploaded successfully:", file);
    }
  };

  const handleSubmit = () => {
    console.log(incomeRemainderData);
    onSubmit(incomeRemainderData);

  };

  const handleEnglishDateChange = (adDate: string) => {
    // console.log("Selected English Date (AD):", adDate);
  
    // Convert AD to BS
    const bsDate = adToBs(adDate); 
   
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      dateReceivedAD: adDate,
      dateReceivedBS: bsDate, // Update BS date
    }));
    console.log("BS Date:", bsDate);
  };
  
  const handleNepaliDateChange = (bsDate: string) => {
    //console.log("Selected Nepali Date (BS):", bsDate);
    // Convert BS to AD
    const adDate = bsToAd(bsDate);
    console.log("AD Date:", adDate);
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      dateReceivedBS: bsDate,
      dateReceivedAD: adDate, // Update AD date
    }));
  };
  // const rules = {
  //   incomeTitle: [{ required: true, message: 'Please enter income title!' }],
  //   incomeAccount: [{ required: true, message: 'Please enter income account!' }],
  //   incomeCategory: [{ required: true, message: 'Please enter income category!' }],
  //   incomeAmount: [
  //     { required: true, message: 'Please enter income amount!' },
  //     {
  //       pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
  //       message: 'Please enter a valid amount!',
  //     },
  //   ],
  //   dateReceivedAD: [{ required: true, message: 'Please enter income received date (AD)!' }],
  //   paymentMethod: [{ required: true, message: 'Please enter payment method!' }],
  //   payeeName: [{ required: true, message: 'Please enter payment name!' }],
  //   dateRemainderAD: [{ required: true, message: 'Please enter income remainder date (AD)!' }],
  //   incomeFrequency: [{ required: true, message: 'Please enter income frequency!' }],
  //   interestRate: [{ required: true, message: 'Please enter interest rate!' }],
  // };





  return (
    <div className="w-full flex my-2">
      <Form
        form={form}
        name='income_remainder_form'
        layout='vertical'
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <div className="grid grid-cols-2 gap-x-6 ">
          {/* <Form.Item
            className='h-[30px]'
            name="incomeTitle"
          > */}
            <InputField
              label="Income Title"
              name="incomeTitle"
              type="text"
             // value={incomeRemainderData.incomeTitle}
              onChange={() => handleInputFieldChange('incomeTitle', incomeRemainderData.incomeTitle)}
              placeholder="Enter Income Title"
              required

            />
          {/* </Form.Item> */}

          {/* <Form.Item
            className='h-[30px]'
            name="incomeAccount"
          > */}
            <Selects
              label="Income Account"
              name='incomeAccount'
              placeholder="Select Income Account"
              value={incomeRemainderData.incomeAccount}
              onChange={(value) => handleSelectChange('incomeAccount', value)}
              options={incomeAccounts}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
              //required
            />
          {/* </Form.Item> */}


          {/* <Form.Item
            className='h-[30px]'
          > */}
            <Selects
              label="Income Category"
              name='incomeCategory'
              placeholder="Select Income Category"
              value={incomeRemainderData.incomeCategory}
              onChange={(value) => handleSelectChange('incomeCategory', value)}
              options={incomeCategories}
              onAddNewOption={handleAddNewOption}
            />
          {/* </Form.Item> */}

          {/* <Form.Item
            className='h-[30px]'
            name="incomeAmount"
          // rules={rules.incomeAmount}
          > */}
            <InputField
              label="Income Amount"
              name="incomeAmount"
              type="number"
              //value={incomeRemainderData.incomeAmount}
              onChange={() => handleInputFieldChange('incomeAmount', incomeRemainderData.incomeAmount)}
              placeholder="Enter Income Amount"
              required

            />
          {/* </Form.Item> */}
          {/* </div> */}


          {/* <Form.Item
            className='h-[30px]'
            name="dateReceivedAD"
           // label="Received Date (AD)"
          //rules={rules.dateReceivedAD}
          > */}
            <EnglishDatePicker
              label='Received Date (AD)'
              value={incomeRemainderData.dateReceivedAD}
              onChange={handleEnglishDateChange}
              
            />
          {/* </Form.Item> */}

          {/* <Form.Item
            // className='h-[30px]'
            // name="dateReceivedBS"
            //label="Received Date (BS)"
          > */}
            < NepaliDatePicker
              label="Received Date (BS)"
              value={incomeRemainderData.dateReceivedBS}
              onChange={handleNepaliDateChange}
            
            />
          {/* </Form.Item>
          */}

{/* <Form.Item
            //className='h-[30px]'
            //name="dateReceivedBS"
            //label="Received Date (BS)"
            > */}
      {/* <CalendarPicker
          showEnglishPicker={true}
          showNepaliPicker={true}
          onEnglishDateChange={handleEnglishDateChange}
          onNepaliDateChange={handleNepaliDateChange}
          styles={{ gap: "1.5rem", }}
        /> */}
    {/* </Form.Item> */}

{/* <div className='grid grid-cols-2 gap-x-6'> */}
          {/* <Form.Item
            className='h-[50px]'
            //label="Payment Method"
          // rules={rules.paymentMethod}
          > */}
            <Selects
              label="Payment Method"
              name="paymentMethod"
              placeholder="Select Payment Method"
              value={incomeRemainderData.paymentMethod}
              onChange={(value) => handleSelectChange('paymentMethod', value)}
              options={paymentMethods}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
            />
          {/* </Form.Item> */}


          {/* <Form.Item
            className='h-[50px]'
            name="payeeName"
          // label="Payee Name"
          // rules={rules.payeeName}
          > */}
            <Selects
              label="Payee Name"
              name='payeeName'
              placeholder="Select Payee Name"
              value={incomeRemainderData.payeeName}
              onChange={(value) => handleSelectChange('payeeName', value)}
              options={payeeNames}
              onAddNewOption={handleAddNewOption}
              showSearch={true}
            />
          {/* </Form.Item> */}

          {/* <Form.Item
            className='h-[50px]'
          name="dateRemainderAD"
          label="Remainder Date(AD)"
          // rules={rules.dateRemainderAD}
          > */}
            <EnglishDatePicker
            label='Remainder Date (AD)'
              value={incomeRemainderData.dateRemainderAD}
              onChange={handleDateChange}
            />
          {/* </Form.Item> */}
        </div>
        <div className='grid grid-cols-2 gap-x-6'>
          {/* <Form.Item
            name="isRecurring"
          //label="Regular Recurring Income"

          > */}
            <Checkbox
              name="isRecurring"
              checked={incomeRemainderData.isRecurring}
              onChange={(e) => handleCheckboxChange(e, 'isRecurring')}
            >
              Regular Recurring Income
            </Checkbox>
          {/* </Form.Item> */}

          {incomeRemainderData.isRecurring && (
            // <Form.Item
            //   className='h-[50px]'
            // // name="incomeFrequency"
            // // label="Income Frequency"
            // // rules={rules.incomeFrequency}
            // >
              <Selects
                label="Income Frequency"
                name='incomeFrequency'
                placeholder="Select Income Frequency"
                value={incomeRemainderData.incomeFrequency}
                onChange={(value) => handleSelectChange('incomeFrequency', value)}
                options={incomeCategories}
                onAddNewOption={handleAddNewOption}
                //required
              />
            // </Form.Item>
          )}
          {/* <Form.Item
            name="withInterest"
          //label="With Interest"

          > */}
            <Checkbox
              name="withInterest"
              checked={incomeRemainderData.withInterest}
              onChange={(e) => handleCheckboxChange(e, 'withInterest')}
            >
              With Interest
            </Checkbox>
          {/* </Form.Item> */}

          {incomeRemainderData.withInterest && (
            // <Form.Item
            //   className='h-[30px]'
            // // name="interestRate"
            // // label="Interest Rate (%)"
            // // rules={rules.interestRate}
            // >
              <InputField
                name="interestRate"
                label="Interest Rate (%)"
                type="number"
                //value={incomeRemainderData.interestRate}
                onChange={() => handleInputFieldChange('interestRate', incomeRemainderData.interestRate)}
                placeholder="Select Interest Rate"
                required
              />

            // </Form.Item>
          )}

        </div>
        <div className='w-full'>
        {/* <Form.Item
            className='mt-[-50px]'
            // name="file"
            // label="File"
          > */}
            {/* <InputField
              name="file"
              type="file"
              onChange={handleFileChange}
              placeholder="Select File"
            /> */}
            {/* <FileUpload
              onFileSubmit={handleFileChange}
              onFileValidate={(file) => file?.type === "text/csv"} // Validate PDFs
              supportedFormats="CSV"

            /> */}
            <FileUploader
              onFileSubmit={handleFileChange}
              onFileValidate={(file) => {
                if (!file) return false;
                const allowedTypes = ["image/png", "image/jpeg"];
                return allowedTypes.includes(file.type);
              }}
              supportedFormats="PNG, JPG"
              height='150px'
              width='750px'
            />

          {/* </Form.Item> */}

          {/* <Form.Item
            name="remarks"

          > */}
            <InputField
              name="remarks"
              label="Remarks"
              type="textarea"
              //value={incomeRemainderData.remarks}
              onChange={() => handleInputFieldChange('remarks', incomeRemainderData.remarks)}
              placeholder="Remarks"
            />
          {/* </Form.Item> */}
         
        </div>

        <div className="flex bottom-0 justify-end p-4 m-2">
          <Buttons
            color="primary"
            label="Submit Income Remainder"
            variant=""
            htmlType='submit'
            icon={<FiSave />}
          />
        </div>

      </Form>


    </div>
  );
};

export default IncomeRemainderForm;






