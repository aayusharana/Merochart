import { useState } from 'react';
import { Input, Select, Modal, Form, Checkbox } from 'antd';
import Buttons from '../../../../shared/components/Button';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import dayjs from 'dayjs';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import { FiSave } from 'react-icons/fi';
import { convertToBS } from '../../../../shared/components/DateConversion';
import CSVUploadForm from '../../../../modules/dashboards/InvestmentSector/Transactions/CSVform';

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

  const [incomeAccounts, setIncomeAccounts] = useState(['0125437873498', '0012356578901', '0012356578901']);
  const [incomeCategories, setIncomeCategories] = useState(['Cash', 'Bank', 'Investment']);
  const [paymentMethods, setPaymentMethods] = useState(['Cheque', 'Bank Transfer', 'PhonePay', 'ESewa']);
  const [payeeNames, setpayeeNames] = useState(['ABC', 'XYZ']);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newOption, setNewOption] = useState('');
  const [targetSelect, setTargetSelect] = useState('');

  

  const handleEnglishDateChange = (date: any) => {
    const bsDate = convertToBS(date);
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      dateReceivedAD: date ? date.format('MM-DD-YYYY') : 'N/A',
      dateReceivedBS: bsDate, 
    })); 
  };
  const handleDateChange = (date: any) => {
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      dateRemainderAD: date ? date.format('MM-DD-YYYY') : 'N/A',
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const showAddNewModal = (selectKey: string) => {
    setTargetSelect(selectKey);
    setNewOption('');
    setIsModalVisible(true);
  };

  const handleAddNewOption = () => {
    if (newOption.trim()) {
      switch (targetSelect) {
        case 'incomeAccount':
          setIncomeAccounts([...incomeAccounts, newOption]);
          break;
        case 'incomeCategory':
          setIncomeCategories([...incomeCategories, newOption]);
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
    const file = e.target.files?.[0] || null; // Get the file or fallback to null
    setIncomeRemainderData((prevData) => ({
      ...prevData,
      file: file,
    }));
  };
  // const handleFileUpload = async (file: File | null) => {
  //   setIncomeRemainderData((prevData) => ({
  //     ...prevData,
  //     file,
  //   }));
  // };

  const handleSubmit = () => {
    console.log(incomeRemainderData);
    onSubmit(incomeRemainderData);

  };
  const rules = {
    incomeTitle: [{ required: true, message: 'Please enter income title!' }],
    incomeAccount: [{ required: true, message: 'Please enter income account!' }],
    incomeCategory: [{ required: true, message: 'Please enter income category!' }],
    incomeAmount: [
      { required: true, message: 'Please enter income amount!' },
      {
        pattern: /^[0-9]+(\.[0-9]{1,2})?$/,
        message: 'Please enter a valid amount!',
      },
    ],
    dateReceivedAD: [{ required: true, message: 'Please enter income received date (AD)!' }],
    paymentMethod: [{ required: true, message: 'Please enter payment method!' }],
    payeeName: [{ required: true, message: 'Please enter payment name!' }],
    dateRemainderAD: [{ required: true, message: 'Please enter income remainder date (AD)!' }],
    incomeFrequency: [{ required: true, message: 'Please enter income frequency!' }],
    interestRate: [{ required: true, message: 'Please enter interest rate!' }],
  };


  return (
    <div className="w-full flex flex-col">
      <Form
      form={form}
        name='income_remainder_form'
        layout='vertical'
        onFinish={handleSubmit}
      >
        <div className="grid grid-cols-3 gap-6 ">
          <Form.Item
          className='h-[50px]'
            name="incomeTitle"
            label="Income Title"
            rules={rules.incomeTitle}
          >
            <Input
              name="incomeTitle"
              value={incomeRemainderData.incomeTitle}
              onChange={handleInputChange}
              placeholder="Enter Income Title"
              required

            />
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="incomeAccount"
            label="Income Account"
            rules={rules.incomeAccount}
          >
            <Select
              value={incomeRemainderData.incomeAccount}
              onChange={(value) => handleSelectChange('incomeAccount', value)}
              placeholder="Select Income Account"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('incomeAccount')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {incomeAccounts.map((account) => (
                <Select.Option key={account} value={account}>
                  {account}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="incomeCategory"
            label="Income Category"
            rules={rules.incomeCategory}
          >
            <Select
              value={incomeRemainderData.incomeCategory}
              onChange={(value) => handleSelectChange('incomeCategory', value)}
              placeholder="Select Income Category"

              dropdownRender={(menu) => (
                <>
                  {menu}
                  <div className="px-2 py-1 text-blue-500 cursor-pointer" onClick={() => showAddNewModal('incomeCategory')}>
                    + Add New
                  </div>
                </>
              )}
            >
              {incomeCategories.map((category) => (
                <Select.Option key={category} value={category}>
                  {category}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="incomeAmount"
            label="Income Amount"
            rules={rules.incomeAmount}
          >
            <Input
              name="incomeAmount"
              type="number"
              value={incomeRemainderData.incomeAmount}
              onChange={handleInputChange}
              placeholder="Enter Income Amount"

            />
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="dateReceivedAD"
            label="Received Date (AD)"
            rules={rules.dateReceivedAD}
          >
            <DatePickers
              pickerType="date"
              value={incomeRemainderData.dateReceivedAD  ? dayjs(incomeRemainderData.dateReceivedAD) : null}
              onChange={handleEnglishDateChange}
              placeholder="Select Date"
            />
          </Form.Item>

          <Form.Item
           className='h-[50px]'
           // name="dateReceivedBS"
            label="Received Date (BS)"
          >
            <Input
              name="dateReceivedBS"
              value={incomeRemainderData.dateReceivedBS}
              placeholder="BS Date"
              disabled
            />
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="paymentMethod"
            label="Payment Method"
            rules={rules.paymentMethod}
          >
            <Select
              value={incomeRemainderData.paymentMethod || '-'}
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
           className='h-[50px]'
            name="payeeName"
            label="Payee Name"
            rules={rules.payeeName}
          >
            <Select
              value={incomeRemainderData.payeeName}
              onChange={(value) => handleSelectChange('payeeName', value)}
              placeholder="Select Payment Name"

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
           className='h-[50px]'
            name="dateRemainderAD"
            label="Remainder Date(AD)"
            rules={rules.dateRemainderAD}
          >
            <DatePickers
              pickerType="date"
              onChange={handleDateChange}
              value={incomeRemainderData.dateRemainderAD ? dayjs(incomeRemainderData.dateRemainderAD) : null}
              placeholder="Select Date"
            />
          </Form.Item>

          <Form.Item
           className='h-[50px]'
            name="isRecurring"
            label="Regular Recurring Income"

          >
            <Checkbox
              name="isRecurring"
              checked={incomeRemainderData.isRecurring}
              onChange={(e) => handleCheckboxChange(e, 'isRecurring')}
            >
              Regular Recurring Income
            </Checkbox>
          </Form.Item>

          {incomeRemainderData.isRecurring && (
            <Form.Item
             className='h-[50px]'
              name="incomeFrequency"
              label="Income Frequency"
              rules={rules.incomeFrequency}
            >
              <Select
                value={incomeRemainderData.incomeFrequency}
                onChange={(value) => handleSelectChange('incomeFrequency', value)}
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
           className='h-[50px]'
            name="withInterest"
            label="With Interest"

          >
            <Checkbox
              name="withInterest"
              checked={incomeRemainderData.withInterest}
              onChange={(e) => handleCheckboxChange(e, 'withInterest')}
            >
              With Interest
            </Checkbox>
          </Form.Item>

          {incomeRemainderData.withInterest && (
            <Form.Item
             className='h-[50px]'
              name="interestRate"
              label="Interest Rate (%)"
              rules={rules.interestRate}
            >
              <Input
                name="interestRate"
                type="number"
                value={incomeRemainderData.interestRate}
                onChange={handleInputChange}
                placeholder="Select Interest Rate"
              />
                
            </Form.Item>
          )}
           <Form.Item
            className='h-[50px]'
            name="remarks"
            label="Remarks"
          >
            <Input
              name="remarks"
              value={incomeRemainderData.remarks}
              onChange={handleInputChange}
              placeholder="Enter Remarks"
            />
          </Form.Item>

           <Form.Item
            className='h-[50px]'
            name="file"
            label="File"
          >
            <Input
              name="file"
              type="file"
              onChange={handleFileChange}
              placeholder="Select File"
            />
             {/* <CSVUploadForm
                        onFileSubmit={handleFileUpload}
                        successMessage="CSV uploaded successfully!"
                        errorMessage="Please upload a valid CSV file."
                       // buttonLabel="Upload CSV"
                      
                       
                    /> */}

          </Form.Item>

         

        </div>
        <div className="flex bottom-0 justify-end p-4 m-2">
            <Buttons
              color="success"
              label="Submit Income Remainder"
              variant=""
              htmlType='submit'
              icon={<FiSave />}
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

export default IncomeRemainderForm;






{/* <div className='grid gridcols2 gap4'>
        <div className="flex flexcol">
          <label className="fontmedium">Income Title</label>
          <Input
            name="incomeTitle"
            value={incomeRemainderData.incomeTitle}
            onChange={handleInputChange}
            placeholder="Enter Income Title"
            
            
           
          />
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Income Account</label>
          <Select
            value={incomeRemainderData.incomeAccount}
            onChange={(value) => handleSelectChange('incomeAccount', value)}
            placeholder="Select Income Account"
            
            dropdownRender={(menu) => (
              <>
                {menu}
                <div className="px2 py1 textblue500 cursorpointer" onClick={() => showAddNewModal('incomeAccount')}>
                  + Add New
                </div>
              </>
            )}
          >
            {incomeAccounts.map((account) => (
              <Select.Option key={account} value={account}>
                {account}
              </Select.Option>
            ))}
          </Select>
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Income Category</label>
          <Select
            value={incomeRemainderData.incomeCategory}
            onChange={(value) => handleSelectChange('incomeCategory', value)}
            placeholder="Select Income Category"
            
            dropdownRender={(menu) => (
              <>
                {menu}
                <div className="px2 py1 textblue500 cursorpointer" onClick={() => showAddNewModal('incomeCategory')}>
                  + Add New
                </div>
              </>
            )}
          >
            {incomeCategories.map((category) => (
              <Select.Option key={category} value={category}>
                {category}
              </Select.Option>
            ))}
          </Select>
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Income Amount</label>
          <Input
            name="incomeAmount"
            type="number"
            value={incomeRemainderData.incomeAmount}
            onChange={handleInputChange}
            placeholder="Enter Income Amount"
            
          />
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Received Date (AD)</label>
          <DatePickers
            pickerType="date"
            value={incomeRemainderData.dateReceivedAD ? dayjs(incomeRemainderData.dateReceivedAD) : null}
            onChange={handleEnglishDateChange}
            placeholder="Select Date"
            
          />
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Received Date (BS)</label>
          <Input
            name="dateReceivedBS"
            value={incomeRemainderData.dateReceivedBS}
            placeholder="BS Date"
            disabled
          />
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Payment Method</label>
          <Select
            value={incomeRemainderData.paymentMethod}
            onChange={(value) => handleSelectChange('paymentMethod', value)}
            placeholder="Select Payment Method"
            
            dropdownRender={(menu) => (
              <>
                {menu}
                <div className="px2 py1 textblue500 cursorpointer" onClick={() => showAddNewModal('paymentMethod')}>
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
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Payment Name</label>
          <Select
            value={incomeRemainderData.payeeName}
            onChange={(value) => handleSelectChange('payeeName', value)}
            placeholder="Select Payment Name"
            
            dropdownRender={(menu) => (
              <>
                {menu}
                <div className="px2 py1 textblue500 cursorpointer" onClick={() => showAddNewModal('payeeName')}>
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
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">File</label>
          <Input
            name="file"
            type="file"
            onChange={handleFileChange}
            placeholder="Select File"
            
          />
        </div>


        <div className="flex flexcol">
          <label className="fontmedium">Remarks</label>
          <Input
            name="remarks"
            value={incomeRemainderData.remarks}
            onChange={handleInputChange}
            placeholder="Enter Remarks"
          />
        </div>

        <div className='flex flexcol'>
          <label className="fontmedium">Remainder Date(AD)</label>
          <DatePickers
            pickerType="date"
            onChange={handleDateChange}
            value={incomeRemainderData.dateRemainderAD ? dayjs(incomeRemainderData.dateRemainderAD) : null}
            placeholder="Select Date"
          
          />
        </div>

        <div className='flex flexcol'>
        <Checkbox
          name="isRecurring"
          checked={incomeRemainderData.isRecurring}
          onChange={(e) => handleCheckboxChange(e, 'isRecurring')}
        >
          Regular Recurring Income
        </Checkbox>
        </div>

        {incomeRemainderData.isRecurring && (
        <div className="flex flexcol">
          <label className="fontmedium">Income Frequency</label>
          <Select
            value={incomeRemainderData.incomeFrequency}
            onChange={(value) => handleSelectChange('incomeFrequency', value)}
            placeholder="Select Frequency"
          >
            <Select.Option value="Daily">Daily</Select.Option>
            <Select.Option value="Weekly">Weekly</Select.Option>
            <Select.Option value="Monthly">Monthly</Select.Option>
            <Select.Option value="Quarterly">Quarterly</Select.Option>
            <Select.Option value="Yearly">Yearly</Select.Option>
          </Select>
        </div>
      )}

      
          <div className="flex flexcol">
            
          <Checkbox
          name="withInterest"
          checked={incomeRemainderData.withInterest}
          onChange={(e) => handleCheckboxChange(e, 'withInterest')}
        >
          With Interest
        </Checkbox>
          </div>

          {incomeRemainderData.withInterest && (
        <div className="flex flexcol">
          <label className="fontmedium">Interest Rate (%)</label>
          <Select
          value={incomeRemainderData.interestRate}
          onChange={(value) => handleSelectChange('interestRate', value)}
          placeholder="Select Interest Rate">
            <Select.Option value="0.1">0.1%</Select.Option>
            <Select.Option value="0.2">0.2%</Select.Option>
            <Select.Option value="0.3">0.3%</Select.Option>
            <Select.Option value="0.4">0.4%</Select.Option>
            <Select.Option value="0.5">0.5%</Select.Option>
          </Select>
        </div>
      )}
      </div>
      <div className="flex justifyend p4 m2">
        <Buttons
          color="success"
          label="Submit Income Remainder"
          icon={<FiSave />}
          onClick={handleSubmit}
          className="bggreen600 textwhite px4 py2 rounded"
        />
      </div> */}