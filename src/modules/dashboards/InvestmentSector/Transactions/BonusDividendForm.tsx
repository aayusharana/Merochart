import Buttons from '@components/Button';
import { Form, Select } from 'antd';
import DatePickers from '@components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { FaSave } from 'react-icons/fa';
import { Rules } from './Rules';
import Selects from '@components/SelectField';
import InputField from '@components/ReusableInputs/InputFieldProps';

interface BonusDividendData {
  shareholder: string;
  receivedDate: string;
  company: string;
  bonusShareQuantity: string;
}

const BonusDividendForm = () => {
  const [form] = Form.useForm();
  const [bonusDividendData, setBonusDividendData] = useState<BonusDividendData>({
    shareholder: '',
    receivedDate: '',
    company: '',
    bonusShareQuantity: '',
  });
  const handleCompanyChange = (value: string) => {
    setBonusDividendData((prevData) => ({
      ...prevData,
      company: value,
    }));
  };
  const [shareholder, setShareholder] = useState([
    { value: '1', label: 'Shareholder A' },
    { value: '2', label: 'Shareholder B' },
  ])

  const [company, setCompany] = useState([
    { value: '1', label: 'JBBL' },
    { value: '2', label: 'NEFRA' },
    { value: '3', label: 'HRL' },
    { value: '4', label: 'UBSL' },
    { value: '5', label: 'NFS' },
    { value: '6', label: 'NIBLSF' },
    { value: '7', label: 'NICADF' },
    { value: '8', label: 'NMBSBFE' },
    { value: '9', label: 'NIBLSF' },
    { value: '10', label: 'NICADF' },
  ])

  const handleAddNewOption = (newOption: any) => {
    setShareholder((prev) => [
      ...prev, { value: newOption, label: newOption }])
    setCompany((prev) => [
      ...prev, { value: newOption, label: newOption }])
  }


  const handleShareholderChange = (value: string) => {
    setBonusDividendData((prevData) => ({
      ...prevData,
      shareholder: value,
    }));
  };
  const handleInputChange = (field: string, value: string | number) => {
    setBonusDividendData((prevData) => ({
        ...prevData,
        [field]: value,
    }));
};



  // const handleSelectChange = (name: string, value: string) => {
  //   setBonusDividendData((prevData) => ({
  //     ...prevData,
  //     name: value,
  //   }));
  // };


  const handleDateChange = (date: Dayjs | null) => {
    setBonusDividendData((prevData) => ({
      ...prevData,
      receivedDate: date ? date.format('YYYY-MM-DD') : '',
    }));
  };


  const handleSubmit = () => {
    console.log('Form Data:', bonusDividendData);
  };

  return (
    <div>
      <Form
        form={form}
        name='bonus_dividend_form'
        layout='vertical'
        onFinish={handleSubmit}
      >
        <div className='h-[400px]'>
          <div className="grid grid-cols-2 gap-6 ">
            <Form.Item
              name='shareholder'
              label='Shareholder'
              className='h-[30px]'
              rules={Rules.shareholder}>

              <Selects
              name='shareholder'
                label='Shareholder'
                placeholder='select shareholder'
                value={bonusDividendData.shareholder}
                onChange={value => handleShareholderChange(value)}
                options={shareholder}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>


            <Form.Item
              className='h-[40px]'
              name="company"
              label="Company"
              rules={Rules.company}
            >


              <Selects
              name='company'
                label="Company"
                placeholder="Select Company"
                value={bonusDividendData.company}
                onChange={(value) => handleCompanyChange(value)}
                options={company}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
              />
            </Form.Item>


            <Form.Item
              name="receivedDate"
              label="Received Date"
              rules={Rules.receivedDate}
            >
              <DatePickers
                pickerType="date"
                value={bonusDividendData.receivedDate ? dayjs(bonusDividendData.receivedDate) : null}
                onChange={handleDateChange}
                placeholder="Select Date"
              />
            </Form.Item>


            <Form.Item
              name="bonusShareQuantity"
              label="Bonus Share Quantity (Units)"
              rules={Rules.bonusShareQuantity}
            >
              <InputField
                label='Bonus Share Quantity (Units)'
                name="bonusShareQuantity"
                type="number"
                onChange={()=> handleInputChange('bonusShareQuantity', bonusDividendData.bonusShareQuantity)}
                placeholder="Enter Quantity"

                required
              />
            </Form.Item>
          </div>
        </div>

        <div className="flex justify-end ">
          <Buttons
            color="success"
            label="Save Bonus Dividend"
            variant=""
            htmlType='submit'
            icon={<FaSave />}
          />
        </div>


      </Form >
    </div >

  );
};

export default BonusDividendForm;





