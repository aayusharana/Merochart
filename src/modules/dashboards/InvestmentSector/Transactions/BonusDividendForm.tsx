import Buttons from '../../../../shared/components/Button';
import { Form, Input, Select } from 'antd';
import DatePickers from '../../../../shared/components/DatePicker/DateRange';
import { useState } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import { FaSave } from 'react-icons/fa';
import { Rules } from './Rules';
import SelectWithCustomInput from '../../../../shared/components/SelectWithCustomInput';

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
const handleShareholderChange = (value: string) => {
  setBonusDividendData((prevData) => ({
        ...prevData,
        shareholder: value,
    }));
};
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (!name) return;
    setBonusDividendData((prevData) => ({
      ...prevData,
      [name]: value,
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
    console.log('Form Data:',bonusDividendData);
  };

  return (
    <div>
      <Form
        form={form}
        name='bonus_dividend_form'
        layout='vertical'
        onFinish={handleSubmit}
      >
        <div className='w-full my-[4px] py-[4px] h-[300px]'>
          <div className="grid grid-cols-2 gap-6 ">
            <Form.Item
             className='h-[30px]'
              rules={Rules.shareholder}>   
              <SelectWithCustomInput
                value={bonusDividendData.shareholder}
                onChange={value=> handleShareholderChange(value)}
                options={["Sunita Shrestha", "John Doe"]}
                placeholder="Select or input a shareholder"
                name="shareholder"
                rules={Rules.shareholder}
              />
            </Form.Item>

         
            <Form.Item
             className='h-[40px]'
              name="company"
              label="Company"
              rules={Rules.company}
            >
              <Select
                value={bonusDividendData.company}
                onChange={value=> handleCompanyChange(value)}
                placeholder="Select Company"

              >
                <Select.Option value="jbbl">JBBL</Select.Option>
                <Select.Option value="nefra">NEFRA</Select.Option>
                <Select.Option value="hrl">HRL</Select.Option>
                <Select.Option value="ubsl">UBSL</Select.Option>
                <Select.Option value="nfs">NFS</Select.Option>
              </Select>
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
              <Input
                name="bonusShareQuantity"
                type="number"
                value={bonusDividendData.bonusShareQuantity}
                onChange={handleInputChange}
                placeholder="Enter Quantity"

                required
              />
            </Form.Item>
          </div>
        </div>

        <div className="flex justify-end p-4 m-2">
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





