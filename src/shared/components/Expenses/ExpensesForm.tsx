import { useState } from 'react';
import { Input, Select, Modal, Form, DatePicker} from 'antd';
import Buttons from '../Button';
import { MdDone } from 'react-icons/md';
import dayjs from 'dayjs';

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
    expensesTitle: '',
    expensesAccount: '',
    expensesCategory: '',
    expensesAmount: '',
    dateReceivedAD: '',
    dateReceivedBS: '',
    paymentMethod: '',
    payeeName: '',
    file: null,
    remarks: '',
    dateRemainderAD: '',
    expensesFrequency: '',
    withInterest: false,
    interestRate: '',

  });

  const [expensesAccounts, setexpensesAccounts] = useState(['0125437873498', '0012356578901', '0012356578901']);
  const [expensesCategories, setexpensesCategories] = useState(['Cash', 'Bank', 'Investment']);
  const [paymentMethods, setPaymentMethods] = useState(['Cheque', 'Bank Transfer', 'PhonePay', 'ESewa']);
  const [payeeNames, setpayeeNames] = useState(['sunita', 'b','sunita']);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newOption, setNewOption] = useState('');
  const [targetSelect, setTargetSelect] = useState('');
  const [dragging, setDragging] = useState(false);




const handleDateChange = (date:any) => {
    setexpensesData((prev) => ({
        ...prev,
        dateRemainderAD: date ? date.format('YYYY-MM-DD') : null,
    }));
};


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setexpensesData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };



  const handleSelectChange = (key: string, value: any) => {
    setexpensesData((prevData) => ({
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
    setexpensesData((prevData) => ({
      ...prevData,
      file: file,
    }));
  };

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      setExpensesData((prevData) => ({
        ...prevData,
        file: files[0],
      }));
    }
  };

  const handleFileDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleFileDragLeave = () => {
    setDragging(false);
  };



  const handleSubmit = () => {

    onSubmit(expensesData);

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
        name='expenses_remainder_form'
        layout='vertical'
        initialValues={expensesData}
        onFinish={handleSubmit}
        
      >
        <div className="grid grid-cols-2 gap-6 h-[400px] overflow-y-scroll scrollbar-none">
          <Form.Item
            style={{ height: "35px", }}
            name="expensesTitle"
            label="Expenses Title"
            rules={rules.expensesTitle}
          >
            <Input
              style={{ height: "35px", }}
              name="ExpensesTitle"
              value={expensesData.expensesTitle}
              onChange={handleInputChange}
              placeholder="Enter expenses title"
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
              value={expensesData.expensesAccount}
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
              value={expensesData.expensesCategory}
              onChange={(value) => handleSelectChange('expensesCategory', value)}
              placeholder="Select expenses category"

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
            name="ExpensesAmount"
            label="Expenses Amount"
            rules={rules.expensesAmount}
          >
            <Input
              style={{ height: "35px", }}
              name="ExpensesAmount"
              type="number"
              value={expensesData.expensesAmount}
              onChange={handleInputChange}
              placeholder="Enter expenses amount"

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
          value={expensesData.dateRemainderAD ? dayjs(expensesData.dateRemainderAD) : null} />
          </Form.Item>

          <Form.Item
            style={{ height: "35px", }}
            name="paymentMethod"
            label="Payment Method"
            rules={rules.paymentMethod}
          >
            <Select
              value={expensesData.paymentMethod}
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
              value={expensesData.payeeName}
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
            <div
 
           onDrop={handleFileDrop}
            onDragOver={handleFileDragOver}
            onDragLeave={handleFileDragLeave}
            // className={`border-dashed border-2 p-4 text-center ${
            //   dragging ? 'border-blue-500 bg-blue-100' : 'border-gray-300'
            // }`}
            >
               {expensesData.file ? (
      <p>{expensesData.file.name}</p>
    ) : (
  <p></p>
    )}
            </div>
            <Input
              style={{ height: "35px", }}
              name="file"
              type="file"
              onChange={handleFileChange}
              placeholder="Select File"
              className="hidden"
                id="fileInput"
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
              value={expensesData.remarks}
              onChange={handleInputChange}
              placeholder="Enter Remarks"
            />
          </Form.Item>
          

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

export default ExpensesForm;