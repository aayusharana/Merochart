import Buttons from "@components/Button";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";
import { Form } from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import { Rules } from "./Rules";

import Selects from "@components/SelectField";
import { convertNepaliToEnglishDigits } from "../../../../../src/utils/dateConversion";
import EnglishDatePicker from "@components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@components/NepaliDatePicker/NepaliDatePicker";
import InputField from "@components/ReusableInputs/InputFieldProps";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";

const BuyForm = () => {
  const [form] = Form.useForm();
  const [buyDataList, setBuyDataList] = useState([
    {
      shareholder: "",
      purchaseDateAD: "",
      purchaseDateBS: "",
      company: "",
      quantity: "",
      rate: "",
      dpCharge: "",
      costPerShare: "",
      totalAmount: "",
    },
  ]);
  const [shareholder, setShareholder] = useState([
    { value: "1", label: "Shareholder A" },
    { value: "2", label: "Shareholder B" },
  ]);

  const [company, setCompany] = useState([
    { value: "1", label: "JBBL" },
    { value: "2", label: "NEFRA" },
    { value: "3", label: "HRL" },
    { value: "4", label: "UBSL" },
    { value: "5", label: "NFS" },
    { value: "6", label: "NIBLSF" },
    { value: "7", label: "NICADF" },
    { value: "8", label: "NMBSBFE" },
    { value: "9", label: "NIBLSF" },
    { value: "10", label: "NICADF" },
  ]);

  const handleAddNewOption = (newOption: any) => {
    setShareholder((prev) => [...prev, { value: newOption, label: newOption }]);
    setCompany((prev) => [...prev, { value: newOption, label: newOption }]);
  };

  const handleBuyDataChange = (index: number, e: any) => {
    const { name, value } = e.target;
    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = { ...newData[index], [name]: value };
      return newData;
    });
  };

  const handleSelectChange = (index: number, e: any) => {
    const { name, value } = e.target;
    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = { ...newData[index], [name]: value };
      return newData;
    });
  };

  const handleAddMore = () => {
    setBuyDataList([
      ...buyDataList,
      {
        shareholder: "",
        purchaseDateAD: "",
        purchaseDateBS: "",
        company: "",
        quantity: "",
        rate: "",
        dpCharge: "",
        costPerShare: "",
        totalAmount: "",
      },
    ]);
  };

  const handleDelete = (index: number) => {
    setBuyDataList(buyDataList.filter((_, i) => i !== index));
  };

  const handleBuyDataSubmit = () => {
    console.log(buyDataList);
  };
  const handleEnglishDateChange = (index: number, adDate: string) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");

    const bsDate = ADToBS(formattedDate);
    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = {
        ...newData[index],
        purchaseDateAD: formattedDate,
        purchaseDateBS: bsDate,
      };
      return newData;
    });
    console.log("Nepali Date:", bsDate);
  };
  const handleNepaliDateChange = (index: number, bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);
  
    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = {
        ...newData[index],
        purchaseDateAD: adDate,
        purchaseDateBS: convertedBSDate,
      };
      console.log("Updated State:", newData);
      return newData;
    });
  };
  
  
  return (
    <div>
      <Form
        form={form}
        name="buy_form"
        layout="vertical"
        onFinish={handleBuyDataSubmit}
        requiredMark={false}
      >
        <div className="h-[400px] overflow-y-scroll scrollbar-none ">
          <div className="grid grid-cols-3 gap-6 h-[70px] ">
            <Form.Item name="shareholder" rules={Rules.shareholder}>
              <Selects
                label="Shareholder"
                placeholder="select shareholder"
                value={buyDataList[0].shareholder}
                onChange={(value) =>
                  handleSelectChange(0, {
                    target: { name: "shareholder", value },
                  })
                }
                options={shareholder}
                onAddNewOption={handleAddNewOption}
                showSearch={true}
                required
              />
            </Form.Item>

            <Form.Item rules={Rules.purchaseDateAD}>
              <EnglishDatePicker
                label="Received Date (AD)"
                value={buyDataList[0]?.purchaseDateAD}
                onChange={(adDate) => handleEnglishDateChange(0, adDate)}
                required
              />
            </Form.Item>

            <Form.Item>
              <NepaliDatePicker
                label="Received Date (BS)"
                value={buyDataList[0]?.purchaseDateBS}
                onChange={(bsDate) => handleNepaliDateChange(0, bsDate)}
                required
              />
            </Form.Item>
          </div>

          {buyDataList.map((buyData, index) => (
            <div key={index} className="flex flex-row py-4 relative w-full">
              <div className="flex flex-col">
                <div className="grid grid-cols-6 gap-6 h-[70px]">
                  <Form.Item
                    name={`company_${index}`}
                  
                    rules={Rules.company}
                  >
                    <Selects
                      label="Company"
                      placeholder="Select Company"
                      value={buyData.company}
                      onChange={(value) =>
                        handleSelectChange(index, {
                          target: { name: "company", value },
                        })
                      }
                      options={company}
                      onAddNewOption={handleAddNewOption}
                      showSearch={true}
                      required
                    />
                  </Form.Item>
                  <InputField
                    label="quantity"
                    type="number"
                    name="quantity"

                    onChange={(value) => handleBuyDataChange(index, value)}
                    placeholder="Enter quality"
                    required
                  />
              
                  <InputField
                    label="Rate"
                    type="number"
                    name="rate"
                    onChange={(value) => handleBuyDataChange(index, value)}
                    placeholder="Enter rate"
                    required
                  />
               
                  <InputField
                    label="dpCharge"
                    type="number"
                    name="dpCharge"
                    onChange={() =>
                      handleBuyDataChange(index, buyData.dpCharge)
                    }
                    placeholder="Enter DP Charge"
                    required
                  />
            
                  <InputField
                    label="costPerShare"
                    type="number"
                    name="costPerShare"
                    onChange={(value) => handleBuyDataChange(index, value)}
                    placeholder="Enter Cost Per Share"
                  />
                
                  <InputField
                    label="totalAmount"
                    type="number"
                    name="totalAmount"
                    onChange={(value) => handleBuyDataChange(index, value)}
                    placeholder="Enter Total Amount"
                  />
                </div>
                {index > 0 && (
                  <Buttons
                    icon={<FaTrash />}
                    onClick={() => handleDelete(index)}
                    className="absolute top-4 right-0 bg-transparent border-none cursor-pointer"
                  ></Buttons>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center ">
          <div className="mr-3">
            <Buttons
              color="primary"
              type=""
              label="Add more"
              variant=""
              icon={<FaPlus />}
              onClick={handleAddMore}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            />
          </div>
          <div>
            <Buttons
              color="primary"
              label="Save Buy Transaction"
              variant=""
              icon={<FaSave />}
              htmlType="submit"
            />
          </div>
        </div>
      </Form>
    </div>
  );
};
export default BuyForm;
