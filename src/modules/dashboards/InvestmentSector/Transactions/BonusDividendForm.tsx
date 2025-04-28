import Buttons from "@/shared/components/Button";
import { Form, message } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { FaSave } from "react-icons/fa";
import Selects from "@/shared/components/SelectField";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";
import { ADToBS } from "ad-bs-date-conversion";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { Stock } from "@/utils/type";
import { Rules } from "./Rules";

interface BonusItems {
  shareholder: number | null;
  receivedDate: string;
  stock: string;
  price: string;
  quantity: string;
  remarks?: string;
}
interface Investor {
  first_name: string;
  id: number;
}
const BonusDividendForm = () => {
  const [form] = Form.useForm();
  const [investorData, setInvestorData] = useState<Investor[]>([]);
  const [bonusDividendData, setBonusDividendData] = useState<BonusItems[]>([
    {
      shareholder: null,
      receivedDate: "",
      stock: "",
      quantity: "",
      price: "",
    },
  ]);

  const [stockList, setStockList] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSelectChange = (
    index: number,
    e: { target: { name: string; value: string | number } }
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
    value: string | number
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

    console.log("BS Date:", bsDate);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const payload = {
        investor: bonusDividendData[0].shareholder,
        transaction_date: bonusDividendData[0].receivedDate,
        stock: bonusDividendData[0].stock,
        quantity: bonusDividendData[0].quantity,
        price: bonusDividendData[0].price,
        remarks: "",
      };

      const response = await jwtAxios.post("/api/portfolio/bonus/", payload);
      console.log("Bonus Dividend saved successfully", response.data);
      message.success("Bonus Dividend saved successfully!");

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
    } catch (error) {
      console.error("Error submitting Bonus Dividend:", error);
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

  const chooseInvestor = investorData?.map((investor) => ({
    label: investor.first_name,
    value: investor.id,
  }));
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
                value={bonusDividendData[0]?.stock}
                onChange={(value) =>
                  handleSelectChange(0, {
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
            <Form.Item className="h-[30px]">
              <EnglishDatePicker
                className="mt-[-4px]"
                label="Received Date (AD)"
                value={bonusDividendData[0]?.receivedDate}
                onChange={(value) => handleDateChange(0, value)}
                required
              />
            </Form.Item>
            <Form.Item className="h-[30px]">
              <InputField
                label="Quantity"
                name="quantity"
                type="number"
                onChange={(value) => handleInputChange(0, "quantity", value)}
                placeholder="Enter Quantity"
                required
              />
            </Form.Item>
            <Form.Item>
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
