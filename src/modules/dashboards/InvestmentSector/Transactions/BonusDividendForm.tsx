import { Form, message } from "antd";
import { ADToBS } from "ad-bs-date-conversion";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { FaSave } from "react-icons/fa";

import Buttons from "@/shared/components/Button";
import Selects from "@/shared/components/SelectField";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";

import jwtAxios from "@crema/services/auth/jwt-auth";
import { InvestorType, PortfolioDataType, Stock } from "@/utils/type";

import { Rules } from "./Rules";

interface BonusItems {
  shareholder: string | number | null;
  receivedDate: string;
  stock: string | number | null;
  price: string;
  quantity: string;
  remarks?: string;
}

interface BonusDividendFormProps {
  editData?: PortfolioDataType;
  onCloseDrawer?: () => void;
}
const BonusDividendForm: React.FC<BonusDividendFormProps> = ({
  editData,
  onCloseDrawer,
}) => {
  const [form] = Form.useForm();
  const [investorData, setInvestorData] = useState<InvestorType[]>([]);
  const [chooseInvestor, setChooseInvestor] = useState<
    { label: string; value: number }[]
  >([]);
  const [bonusDividendData, setBonusDividendData] = useState<BonusItems[]>([
    {
      shareholder: "",
      receivedDate: "",
      stock: "",
      quantity: "",
      price: "",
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
      const initialData: BonusItems = {
        shareholder: matchedInvestor ? matchedInvestor.value : "",
        receivedDate: editData.date || "",
        stock: matchedStock?.id ?? "",
        quantity: editData.quantity?.toString() || "0",
        price: editData.price?.toString() || "0",
        remarks: editData.remarks || "",
      };

      setBonusDividendData([initialData]);

      form.setFieldsValue({
        shareholder: matchedInvestor,
        stock: matchedStock?.symbol,
        quantity: initialData.quantity,
        price: initialData.price,
        remarks: initialData.remarks,
      });
    }
  }, [editData, chooseInvestor, stockList, form, investorData]);

  const handleSelectChange = (
    index: number,
    e: { target: { name: string; value: string | number } },
  ) => {
    const { name, value } = e.target;
    setBonusDividendData((prevData) => {
      const updatedData = [...prevData];
      updatedData[index] = { ...updatedData[index], [name]: value };
      return updatedData;
    });
  };

  const handleInputChange = (
    index: number,
    field: string,
    value: string | number,
  ) => {
    setBonusDividendData((prevData) => {
      const updatedData = [...prevData];
      updatedData[index] = { ...updatedData[index], [field]: value };
      return updatedData;
    });
  };

  const handleDateChange = (index: number, adDate: string) => {
    const dayjsDate = dayjs(adDate);
    const formattedDate = dayjsDate.format("YYYY-MM-DD");

    const bsDate = ADToBS(formattedDate);

    setBonusDividendData((prevData) => {
      const updatedData = [...prevData];
      updatedData[index] = { ...updatedData[index], receivedDate: adDate };
      return updatedData;
    });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (editData) {
        const updatedItem = bonusDividendData[0];
        const payload = {
          transaction_type: "BONUS",
          investor: updatedItem.shareholder?.value ?? updatedItem.shareholder,
          stock: updatedItem.stock,
          quantity: parseInt(updatedItem.quantity),
          price: parseFloat(updatedItem.price),
          remarks: updatedItem.remarks || "",
        };
        await jwtAxios.patch(`/api/portfolio/bonus/${editData.id}/`, payload);
        message.success("Bonus Dividend saved successfully!");
        onCloseDrawer?.();
      } else {
        const requests = bonusDividendData.map((item) =>
          jwtAxios.post("/api/portfolio/bonus/", {
            transaction_type: "BONUS",
            stock: item.stock,
            quantity: parseInt(item.quantity),
            price: parseFloat(item.price),
            investor: item.shareholder,
            transaction_date: item.receivedDate,
            remarks: item.remarks || "",
          }),
        );
        await Promise.all(requests);
        message.success("All bonus dividend saved successfully!");
        form.resetFields();
        setBonusDividendData([
          {
            shareholder: 0,
            receivedDate: "",
            stock: "",
            quantity: "",
            price: "",
            remarks: "",
          },
        ]);
      }
    } catch (error) {
      console.error("Error submitting bonus dividend:", error);
    } finally {
      setLoading(false);
    }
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
        name="bonus_dividend_form"
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        <div className="h-[400px] overflow-y-scroll scrollbar-none">
          <div className="grid grid-cols-3 gap-6 ">
            <Form.Item
              name="shareholder"
              rules={Rules.shareholder}
              className=" h-[35px]"
            >
              <Selects
                name="shareholder"
                label="Shareholder"
                placeholder="select shareholder"
                value={bonusDividendData[0]?.shareholder}
                onChange={(value) =>
                  handleSelectChange(0, {
                    target: { name: "shareholder", value },
                  })
                }
                options={chooseInvestor}
                showSearch={true}
                required
              />
            </Form.Item>

            <Form.Item className="h-[30px]">
              <Selects
                label="Stock"
                placeholder="Select Stock "
                value={bonusDividendData[0].stock || undefined}
                onChange={(value) => handleInputChange(0, "stock", value)}
                options={stockList.map((stock) => ({
                  label: stock.symbol,
                  value: stock.id,
                }))}
                showSearch={true}
                required
              />
            </Form.Item>
            <Form.Item className="h-[30px]">
              <EnglishDatePicker
                className="mt-[-4px]"
                label="Received Date (AD)"
                value={bonusDividendData[0]?.receivedDate}
                onChange={(value) => handleDateChange(0, value)}
                required
              />
            </Form.Item>
            <Form.Item name="quantity" className="h-[30px]">
              <InputField
                label="Quantity"
                name="quantity"
                type="number"
                onChange={(value) => handleInputChange(0, "quantity", value)}
                placeholder="Enter Quantity"
                required
              />
            </Form.Item>
            <Form.Item name="price">
              <InputField
                label="Price"
                name="price"
                type="number"
                onChange={(value) => handleInputChange(0, "price", value)}
                placeholder="Enter Price"
                required
              />
            </Form.Item>
          </div>
        </div>

        <div className="flex justify-end ">
          <Buttons
            color="primary"
            label="Save Bonus Dividend"
            variant=""
            htmlType="submit"
            loading={loading}
            icon={<FaSave />}
          />
        </div>
      </Form>
    </div>
  );
};
export default BonusDividendForm;
