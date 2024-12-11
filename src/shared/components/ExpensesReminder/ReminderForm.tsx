import { useState } from 'react';
import { Input, Select, Modal, Form, Checkbox, DatePicker } from 'antd';
import { CheckboxChangeEvent } from 'antd/es/checkbox';

import dayjs, { Dayjs } from 'dayjs';

import { MdDone } from 'react-icons/md';
import Buttons from '../Button';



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

  const [expensesRemainderData, setexpensesRemainderData] = useState<expensesFormProps>({
  
    expensesTitle: '',
    expensesAccount: '',
    expensesCategory: '',
    expensesAmount: '',
    dateReceivedAD: '',
    dateReceivedBS: '',
    paymentMethod: '',
    payeeName: '',
    file:  null ,
    remarks: '',
    dateRemainderAD: '',
    isRecurring: false,
    expensesFrequency: '',
    withInterest: false,
    interestRate: '',

  });

  const [expensesAccounts, setexpensesAccounts] = useState(['0125437873498', '0012356578901', '0012356578901']);
  const [expensesCategories, setexpensesCategories] = useState(['Cash', 'Bank', 'Investment']);
  const [paymentMethods, setPaymentMethods] = useState(['Cheque', 'Bank Transfer', 'PhonePay', 'ESewa']);
  const [payeeNames, setpayeeNames] = useState(['Cheque', 'Bank Transfer']);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newOption, setNewOption] = useState('');
  const [targetSelect, setTargetSelect] = useState('');

  

  // const handleEnglishDateChange = (date: any) => {
  //   const bsDate = convertToBS(date);
  //   setexpensesRemainderData((prevData) => ({
  //     ...prevData,
  //     dateReceivedAD: date,
  //     dateReceivedBS: bsDate,
  //   }));
  // };

 const handleDateChange = (date:any) => {
    setexpensesRemainderData((prev) => ({
        ...prev,
        dateRemainderAD: date ? date.format('YYYY-MM-DD') : null,
    }));
};


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [name]: value,
      
    }));
  };

  const handleCheckboxChange = (e: CheckboxChangeEvent, key: string) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [key]: e.target.checked,
    }));
  };

  const handleSelectChange = (key: string, value: any) => {
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };

  const showAddNewModal = (selectKey: string) => {
    setTargetSelect(selectKey);
    setNewOption('');
    setIsModalVisible(true);
  };

  const handleAddNewOption = () => {
    if (newOption.trim()) {
      switch (targetSelect) {
        case 'expensesAccount':
          setexpensesAccounts([...expensesAccounts, newOption]);
          break;
        case 'expensesCategory':
          setexpensesCategories([...expensesCategories, newOption]);
          break;
        case 'paymentMethod':
          setPaymentMethods([...paymentMethods, newOption]);
          break;
        case 'payeeName':
          setpayeeNames([...payeeNames, newOption]);
          break;
        default:
          break;
      }
    }
    setIsModalVisible(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null; 
    setexpensesRemainderData((prevData) => ({
      ...prevData,
      file: file,
    }));
  };

  const handleSubmit = () => {
    console.log(expensesRemainderData);

    onSubmit(expensesRemainderData);

  };
  const rules = {
    expensesTitle: [{ required: true, message: 'Please enter expenses title!' }],
    expensesAccount: [{ required: true, message: 'Please enter expenses account!' }],
    expensesCategory: [{ required: true, message: 'Please enter expenses category!' }],
    expensesAmount: [
      { required: true, message: 'Please enter expenses amount!' },
      {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: 'Please enter a valid amount!',
      },
    ],
    dateReceivedAD: [{ required: true, message: 'Please enter expenses received date (AD)!' }],
    paymentMethod: [{ required: true, message: 'Please enter payment method!' }],
    payeeName: [{ required: true, message: 'Please enter payment name!' }],
    dateRemainderAD: [{ required: true, message: 'Please enter expenses remainder date (AD)!' }],
    expensesFrequency: [{ required: true, message: 'Please enter expenses frequency!' }],
    interestRate: [{ required: true, message: 'Please enter interest rate!' }],
  };


  return (
    <div>
      <Form
      form={form}
        name='expenses_remainder_form'
        layout='vertical'
        initialValues={{ dateRemainderAD: null }}
        onFinish={handleSubmit}
        

  
      >
        <div className="grid grid-cols-2 gap-6 mb-[2px] h-[400px] overflow-y-scroll scrollbar-none">
          <Form.Item
            style={{ height: "35px", }}
            name="expensesTitle"
            label="Expenses Title"
            rules={rules.expensesTitle}
          >
            <Input
             style={{ height: "35px", }}
              name="ExpensesTitle"
              value={expensesRemainderData.expensesTitle}
              onChange={handleInputChange}
              placeholder="Enter Expenses Title"
              required

            />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="expensesAccount"
            label="Expenses Account"
            rules={rules.expensesAccount}
          >
            <Select
             style={{ height: "35px", }}
              value={expensesRemainderData.expensesAccount}
              onChange={(value) => handleSelectChange('expensesAccount', value)}
              placeholder="Select expenses Account"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('expensesAccount')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {expensesAccounts.map((account) => (
                <Select.Option key={account} value={account}>
                  {account}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="expensesCategory"
            label="Expenses Category"
            rules={rules.expensesCategory}
          >
            <Select
             style={{ height: "35px", }}
              value={expensesRemainderData.expensesCategory}
              onChange={(value) => handleSelectChange('expensesCategory', value)}
              placeholder="Select Expenses Category"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('expensesCategory')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {expensesCategories.map((category) => (
                <Select.Option key={category} value={category}>
                  {category}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="expensesAmount"
            label="Expenses Amount"
            rules={rules.expensesAmount}
          >
            <Input
             style={{ height: "35px", }}
              name="ExpensesAmount"
              type="number"
              value={expensesRemainderData.expensesAmount}
              onChange={handleInputChange}
              placeholder="Enter expenses Amount"

            />
          </Form.Item>

          {/* <Form.Item
            name="dateReceivedAD"
            label="Received Date (AD)"
            rules={rules.dateReceivedAD}
          >
            <DatePickers
              pickerType="date"
             value={expensesRemainderData.dateReceivedAD ? dayjs(expensesRemainderData.dateReceivedAD) : null}
              onChange={handleDateChange}
              placeholder="Select Date"
            />
          </Form.Item> */}

          {/* <Form.Item
            name="dateReceivedBS"
            label="Received Date (BS)"
          >
            <Input
             style={{ height: "35px", }}
              name="dateReceivedBS"
              value={expensesRemainderData.dateReceivedBS}
              placeholder="BS Date"
              disabled
            />
          </Form.Item> */}

          <Form.Item
            style={{ height: "35px", }}
            name="paymentmethod"
            label="Payment Method"
            rules={rules.paymentMethod}
          >
            <Select
               style={{ height: "35px", }}
              value={expensesRemainderData.paymentMethod}
              onChange={(value) => handleSelectChange('paymentMethod', value)}
              placeholder="Select Payment Method"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('paymentMethod')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {paymentMethods.map((method) => (
                <Select.Option key={method} value={method}>
                  {method}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="payeeName"
            label="Payee Name"
            rules={rules.payeeName}
          >
            <Select
             style={{ height: "35px", }}
              value={expensesRemainderData.payeeName}
              onChange={(value) => handleSelectChange('payeeName', value)}
              placeholder="Select Payee Name"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('payeeName')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {payeeNames.map((name) => (
                <Select.Option key={name} value={name}>
                  {name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="file"
            label="File"
          >
            <Input
             style={{ height: "35px", }}
              name="file"
              type="file"
              onChange={handleFileChange}
              placeholder="Select File"
            />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="remarks"
            label="Remarks"
          >
            <Input
             style={{ height: "35px", }}
              name="remarks"
              value={expensesRemainderData.remarks}
              onChange={handleInputChange}
              placeholder="Enter Remarks"
            />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="dateRemainderAD"
            label="Remainder Date(AD)"
            rules={rules.dateRemainderAD}
          >
          <DatePicker
          onChange={handleDateChange}
          value={expensesRemainderData.dateRemainderAD ? dayjs(expensesRemainderData.dateRemainderAD) : null} />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="isRecurring"
            label="Regular Recurring expenses"

          >
            <Checkbox
              style={{ height: "35px", }}
              name="isRecurring"
              checked={expensesRemainderData.isRecurring}
              onChange={(e) => handleCheckboxChange(e, 'isRecurring')}
            >
              Regular Recurring expenses
            </Checkbox>
          </Form.Item>
          {expensesRemainderData.isRecurring && (
            <Form.Item
            style={{ height: "35px", }}
              name="expensesFrequency"
              label="expenses Frequency"
              rules={rules.expensesFrequency}
            >
              <Select
               style={{ height: "35px", }}
                value={expensesRemainderData.expensesFrequency}
                onChange={(value) => handleSelectChange('expensesFrequency', value)}
                placeholder="Select Frequency"

              >
                <Select.Option value="Daily">Daily</Select.Option>
                <Select.Option value="Weekly">Weekly</Select.Option>
                <Select.Option value="Monthly">Monthly</Select.Option>
                <Select.Option value="Quarterly">Quarterly</Select.Option>
                <Select.Option value="Yearly">Yearly</Select.Option>
              </Select>
            </Form.Item>
          )}


          <Form.Item
            style={{ height: "35px", }}
            name="withInterest"
            label="With Interest"

          >
            <Checkbox
              name="withInterest"
              checked={expensesRemainderData.withInterest}
              onChange={(e) => handleCheckboxChange(e, 'withInterest')}
            >
              With Interest
            </Checkbox>
          </Form.Item>

          {expensesRemainderData.withInterest && (
            <Form.Item
            style={{ height: "35px", }}
              name="interestRate"
              label="Interest Rate (%)"
              rules={rules.interestRate}
            >
              <Input
               style={{ height: "35px", }}
                name="interestRate"
                type="number"
                value={expensesRemainderData.interestRate}
                onChange={handleInputChange}
                placeholder="Select Interest Rate"
              />
                
            </Form.Item>
          )}


        </div>
        <div className="flex justify-end bottom-0">
            <Buttons
              color="success"
              label="Add"
              variant=''
              icon={< MdDone size={15}/>}
             htmlType='submit'
              
            />
          </div>

      </Form>

      <Modal
        title={`Add New ${targetSelect}`}
        visible={isModalVisible}
        onOk={handleAddNewOption}
        onCancel={() => setIsModalVisible(false)}
      >
        <Input
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          placeholder="Enter new value"
        />
      </Modal>
    </div>
  );
};

export default ReminderForm;