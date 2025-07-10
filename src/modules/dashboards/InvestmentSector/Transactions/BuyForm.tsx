import Buttons from "@/shared/components/Button";
import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "@/shared/components/NepaliDatePicker/NepaliDatePicker";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import Selects from "@/shared/components/SelectField";
import { ADToBS, BSToAD } from "ad-bs-date-conversion";
import { Form, message } from "antd";
import dayjs from "dayjs";
import type React from "react";
import { useEffect, useState } from "react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";

import calculateTotal from "@/utils/calculateTotal";
import { convertNepaliToEnglishDigits } from "@/utils/dateConversion";
import type { InvestorType, PortfolioDataType, Stock } from "@/utils/type";
import { Rules } from "./Rules";

import jwtAxios from "@crema/services/auth/jwt-auth";

interface BuyDataItem {
  shareholder: string | number | null;
  buyDataAD: string;
  buyDataBS: string;
  stock: string | number | null;
  quantity: string;
  price: string;
  totalAmount: string;
  remarks?: string;
}

interface BuyFormProps {
  editData?: PortfolioDataType;
  onCloseDrawer?: () => void;
}

const BuyForm: React.FC<BuyFormProps> = ({ editData, onCloseDrawer }) => {
  const [form] = Form.useForm();
  const [investorData, setInvestorData] = useState<InvestorType[]>([]);
  const [chooseInvestor, setChooseInvestor] = useState<
    { label: string; value: number }[]
  >([]);
  console.log({ editData });
  const [buyDataList, setBuyDataList] = useState<BuyDataItem[]>([
    {
      shareholder: "",
      buyDataAD: "",
      buyDataBS: "",
      stock: "",
      quantity: "",
      price: "",
      totalAmount: "",
    },
  ]);

  const [stockList, setStockList] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (investorData) {
      const chooseInvestors = investorData.map((investor) => ({
        label: investor.first_name,
        value: investor.id,
      }));
      setChooseInvestor(chooseInvestors);
    }
  }, [investorData]);

  useEffect(() => {
    if (editData && chooseInvestor.length > 0 && investorData.length > 0) {
      const matchedInvestor = chooseInvestor.find(
        (item) => item.value === editData.shareholder,
      );
      const matchedStock = stockList.find(
        (item) => item.id === editData?.stockId,
      );

      console.log({ matchedStock }, editData.stockId);

      const initialData: BuyDataItem = {
        shareholder: matchedInvestor ? matchedInvestor.value : "",
        buyDataAD: editData.date || "",
        buyDataBS: editData.date ? ADToBS(editData.date) : "",
        stock: matchedStock?.id ?? "",
        quantity: editData.quantity?.toString() || "0",
        price: editData.price?.toString() || "0",
        totalAmount: editData.total?.toString() || "0",
        remarks: editData.remarks || "",
      };

      setBuyDataList([initialData]);

      form.setFieldsValue({
        shareholder: matchedInvestor,
        stock: matchedStock?.symbol,
        quantity: initialData.quantity,
        price: initialData.price,
        remarks: initialData.remarks,
      });
    }
  }, [editData, chooseInvestor, investorData, form, stockList]);

  const handleBuyDataChange = (
    index: number,
    name: string,
    value: string | number,
  ) => {
    setBuyDataList((prevData) => {
      const newData = [...prevData];
      let sanitizedValue = value;
      if ((name === "quantity" || name === "price") && Number(value) < 0) {
        sanitizedValue = 0;
      }

      newData[index] = { ...newData[index], [name]: sanitizedValue };

      const quantity = name === "quantity" ? value : newData[index].quantity;
      const price = name === "price" ? value : newData[index].price;
      const total = calculateTotal(quantity.toString(), price.toString());

      newData[index].totalAmount = total.toString();

      return newData;
    });
  };

  const handleSelectChange = (
    index: number,
    e: { target: { name: string; value: string | number } },
  ) => {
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
        shareholder: buyDataList[0]?.shareholder ?? 0,
        buyDataAD: buyDataList[0]?.buyDataAD,
        buyDataBS: "",
        stock: "",
        quantity: "",
        price: "",
        totalAmount: "",
      },
    ]);
  };

  const handleDelete = (index: number) => {
    setBuyDataList(buyDataList.filter((_, i) => i !== index));
  };

  const handleBuyDataSubmit = async () => {
    setLoading(true);
    try {
      if (editData) {
        const updatedItem = buyDataList[0];
        const payload = {
          transaction_type: "BUY",
          stock: updatedItem.stock,
          quantity: parseInt(updatedItem.quantity),
          price: parseFloat(updatedItem.price),
          investor: updatedItem.shareholder?.value ?? updatedItem.shareholder,
          transaction_date: updatedItem.buyDataAD,
          remarks: updatedItem.remarks || "",
        };

        await jwtAxios.patch(`/api/portfolio/buy/${editData.id}/`, payload);
        message.success("Sell transaction updated successfully!");
        onCloseDrawer?.();
      } else {
        const requests = buyDataList.map((item) =>
          jwtAxios.post("/api/portfolio/buy/", {
            transaction_type: "BUY",
            stock: item.stock,
            quantity: parseInt(item.quantity),
            price: parseFloat(item.price),
            investor: item.shareholder,
            transaction_date: item.buyDataAD,
            remarks: item.remarks || "",
          }),
        );

        await Promise.all(requests);
        message.success("All sell transactions saved successfully!");

        form.resetFields();
        setBuyDataList([
          {
            shareholder: 0,
            buyDataAD: "",
            buyDataBS: "",
            stock: "",
            quantity: "",
            price: "",
            totalAmount: "",
          },
        ]);
      }
    } catch (error) {
      console.error("Error submitting sell data:", error);
      message.error("Failed to save or update sell transaction(s).");
    } finally {
      setLoading(false);
    }
  };

  const handleEnglishDateChange = (index: number, adDate: string) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");
    const bsDate = ADToBS(formattedDate);

    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = {
        ...newData[index],
        buyDataAD: formattedDate,
        buyDataBS: bsDate,
      };
      return newData;
    });
  };

  const handleNepaliDateChange = (index: number, bsDate: string) => {
    const convertedBSDate = convertNepaliToEnglishDigits(bsDate);
    const adDate = BSToAD(convertedBSDate);

    setBuyDataList((prevData) => {
      const newData = [...prevData];
      newData[index] = {
        ...newData[index],
        buyDataAD: adDate,
        buyDataBS: convertedBSDate,
      };
      return newData;
    });
  };

  useEffect(() => {
    const fetchStocks = async () => {
      try {
        const response = await jwtAxios.get("/api/stock/?limit=880");
        setStockList(response?.data?.results);
      } catch (error) {
        console.error("Error fetching stock data:", error);
      }
    };
    fetchStocks();
  }, []);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const response = await jwtAxios.get("/api/investor/investor-details/");
        setInvestorData(response.data.results);
      } catch (error) {
        console.error("Error fetching investors:", error);
      }
    };
    fetchInvestors();
  }, []);
  return (
    <div>
      <Form
        form={form}
        name="sell_form"
        layout="vertical"
        onFinish={handleBuyDataSubmit}
        requiredMark={false}
      >
        <div className="h-[400px] overflow-y-scroll scrollbar-none">
          <div className="grid grid-cols-3 gap-6 h-[70px]">
            <Form.Item name="shareholder" rules={Rules.shareholder}>
              <Selects
                label="Shareholder"
                className="mt-1"
                placeholder="select shareholder"
                value={buyDataList[0]?.shareholder}
                onChange={(value) =>
                  handleBuyDataChange(0, "shareholder", value)
                }
                options={chooseInvestor}
                showSearch={true}
                required
              />
            </Form.Item>

            <Form.Item rules={Rules.sellDateAD}>
              <EnglishDatePicker
                label="Received Date (AD)"
                value={buyDataList[0]?.buyDataAD}
                onChange={(adDate) => handleEnglishDateChange(0, adDate)}
                required
              />
            </Form.Item>

            <Form.Item rules={Rules.sellDataBS}>
              <NepaliDatePicker
                label="Received Date (BS)"
                value={buyDataList[0]?.buyDataBS}
                onChange={(bsDate) => handleNepaliDateChange(0, bsDate)}
                required
              />
            </Form.Item>
          </div>

          {buyDataList.map((buyData, index) => (
            <div key={index} className="flex flex-row py-4 relative w-full">
              <div className="flex flex-col w-full">
                <div className="grid grid-cols-4 gap-6 h-[70px]">
                  <Form.Item>
                    <Selects
                      label="Stock"
                      placeholder="Select Stock"
                      value={buyData.stock || undefined}
                      onChange={(value) =>
                        handleSelectChange(index, {
                          target: { name: "stock", value },
                        })
                      }
                      options={stockList.map((stock) => ({
                        label: stock.symbol,
                        value: stock.id,
                      }))}
                      showSearch={true}
                      required
                    />
                  </Form.Item>
                  <Form.Item>
                    <InputField
                      label="Quantity"
                      type="number"
                      name="quantity"
                      value={buyData.quantity}
                      onChange={(value) =>
                        handleBuyDataChange(index, "quantity", value)
                      }
                      placeholder="Enter quantity"
                      required
                    />
                  </Form.Item>
                  <Form.Item>
                    <InputField
                      label="Price"
                      type="number"
                      name="price"
                      min={0}
                      value={buyData.price}
                      onChange={(value) =>
                        handleBuyDataChange(index, "price", value)
                      }
                      placeholder="Enter price"
                      required
                    />
                  </Form.Item>
                  <div className="mt-1.5 space-y-2">
                    <label className="font-semibold">Total Amount</label>
                    <input
                      className="h-9 border rounded-md border-gray-450 pl-2 focus:outline focus:outline-blue-500 focus:outline-1"
                      name="totalAmount"
                      value={buyData.totalAmount}
                      placeholder="Total Amount"
                      readOnly
                    />
                  </div>
                </div>
                {index > 0 && (
                  <Buttons
                    icon={<FaTrash />}
                    onClick={() => handleDelete(index)}
                    className="absolute top-4 right-0 bg-transparent border-none cursor-pointer"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <div className="mr-3">
            <Buttons
              color="primary"
              type="button"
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
              label="Save Sell Transaction"
              variant=""
              icon={<FaSave />}
              htmlType="submit"
              loading={loading}
            />
          </div>
        </div>
      </Form>
    </div>
  );
};

export default BuyForm;
