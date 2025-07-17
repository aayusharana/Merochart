// import { Form, message } from "antd";
// import { ADToBS } from "ad-bs-date-conversion";
// import { useEffect, useState } from "react";
// import dayjs from "dayjs";
// import { FaSave } from "react-icons/fa";

// import Buttons from "@/shared/components/Button";
// import Selects from "@/shared/components/SelectField";
// import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
// import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";

// import jwtAxios from "@crema/services/auth/jwt-auth";
// import { InvestorType, PortfolioDataType, Stock } from "@/utils/type";

// import { Rules } from "./Rules";

// interface BonusItems {
//   investor: string | number | null;
//   transaction_date: string;
//   stock: string | number | null;
//   price: string;
//   quantity: string;
//   remarks?: string;
// }

// interface BonusDividendFormProps {
//   editData?: PortfolioDataType;
//   onCloseDrawer?: () => void;
// }
// const BonusDividendForm: React.FC<BonusDividendFormProps> = ({
//   editData,
//   onCloseDrawer,
// }) => {
//   const [form] = Form.useForm();
//   const [investorData, setInvestorData] = useState<InvestorType[]>([]);
//   const [chooseInvestor, setChooseInvestor] = useState<
//     { label: string; value: number }[]
//   >([]);
//   const [bonusDividendData, setBonusDividendData] = useState<BonusItems>({
//     investor: "",
//     transaction_date: "",
//     stock: "",
//     quantity: "",
//     price: "",
//   });

//   const [stockList, setStockList] = useState<Stock[]>([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (investorData) {
//       const chooseInvestors = investorData.map((investor) => ({
//         label: investor.first_name,
//         value: investor.id,
//       }));
//       setChooseInvestor(chooseInvestors);
//     }
//   }, [investorData]);

//   useEffect(() => {
//     if (editData && chooseInvestor.length > 0 && investorData.length > 0) {
//       const matchedInvestor = chooseInvestor.find(
//         (item) => item.value === editData.investor
//       );
//       const matchedStock = stockList.find(
//         (item) => item.id === editData?.stockId
//       );
//       const initialData: BonusItems = {
//         investor: matchedInvestor ? matchedInvestor.value : "",
//         transaction_date: editData.date || "",
//         stock: matchedStock?.id ?? "",
//         quantity: editData.quantity?.toString() || "0",
//         price: editData.price?.toString() || "0",
//         remarks: editData.remarks || "",
//       };

//       setBonusDividendData([initialData]);

//       form.setFieldsValue({
//         investor: matchedInvestor,
//         stock: matchedStock?.symbol,
//         quantity: initialData.quantity,
//         price: initialData.price,
//         remarks: initialData.remarks,
//       });
//     }
//   }, [editData, chooseInvestor, stockList, form, investorData]);

//   const handleSelectChange = (e: {
//     target: { name: string; value: string | number };
//   }) => {
//     const { name, value } = e.target;
//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleInputChange = (field: string, value: string | number) => {
//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       [field]: value,
//     }));
//   };

//   const handleDateChange = (field: string, adDate: string) => {
//     // const dayjsDate = dayjs(adDate);
//     // const formattedDate = dayjsDate.format("YYYY-MM-DD");

//     // const bsDate = ADToBS(formattedDate);

//     setBonusDividendData((prevData) => ({
//       ...prevData,
//       [field]: adDate,
//     }));
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     try {
//       if (editData) {
//         const updatedItem = bonusDividendData;
//         const payload = {
//           transaction_type: "BONUS",
//           investor: updatedItem.investor?.value ?? updatedItem.investor,
//           stock: updatedItem.stock,
//           quantity: parseInt(updatedItem.quantity),
//           price: parseFloat(updatedItem.price),
//           remarks: updatedItem.remarks || "",
//         };
//         await jwtAxios.patch(`/api/portfolio/bonus/${editData.id}/`, payload);
//         message.success("Bonus Dividend saved successfully!");
//         onCloseDrawer?.();
//       } else {
//         // const requests = bonusDividendData.map((item) => {
//         //   const payload = {
//         //     transaction_type: "BONUS",
//         //     stock: item.stock,
//         //     quantity: parseInt(item.quantity),
//         //     price: parseFloat(item.price),
//         //     investor: item.investor,
//         //     transaction_date: item.transaction_date,
//         //     remarks: item.remarks || "",
//         //   };
//         //   console.log({ payload });
//         // });
//         const response = await jwtAxios.post("/api/portfolio/bonus/", {
//           bonusDividendData,
//         });
//         console.log({ response });
//         // await Promise.all(requests);
//         message.success("All bonus dividend saved successfully!");
//         form.resetFields();
//         setBonusDividendData({
//           investor: 0,
//           transaction_date: "",
//           stock: "",
//           quantity: "",
//           price: "",
//           remarks: "",
//         });
//       }
//     } catch (error) {
//       console.error("Error submitting bonus dividend:", error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   useEffect(() => {
//     const fetchStocks = async () => {
//       try {
//         const response = await jwtAxios.get("/api/stock/?limit=880");
//         setStockList(response?.data?.results);
//       } catch (error) {
//         console.error("Error fetching stock data:", error);
//       }
//     };
//     fetchStocks();
//   }, []);
//   useEffect(() => {
//     const fetchInvestors = async () => {
//       try {
//         const response = await jwtAxios.get("/api/investor/investor-details/");
//         setInvestorData(response.data.results);
//       } catch (error) {
//         console.error("Error fetching investors:", error);
//       }
//     };
//     fetchInvestors();
//   }, []);

//   return (
//     <div>
//       <Form
//         form={form}
//         name="bonus_dividend_form"
//         layout="vertical"
//         onFinish={handleSubmit}
//         requiredMark={false}
//       >
//         <div className="h-[400px] overflow-y-scroll scrollbar-none">
//           <div className="grid grid-cols-3 gap-6 ">
//             <Form.Item
//               name="investor"
//               rules={Rules.investor}
//               className=" h-[35px]"
//             >
//               <Selects
//                 name="investor"
//                 label="Investor"
//                 placeholder="select investor"
//                 value={bonusDividendData?.investor}
//                 onChange={(value) =>
//                   handleSelectChange({
//                     target: { name: "investor", value },
//                   })
//                 }
//                 options={chooseInvestor}
//                 showSearch={true}
//                 required
//               />
//             </Form.Item>

//             <Form.Item className="h-[30px]">
//               <Selects
//                 label="Stock"
//                 placeholder="Select Stock "
//                 value={bonusDividendData.stock || undefined}
//                 onChange={(value) => handleInputChange("stock", value)}
//                 options={stockList.map((stock) => ({
//                   label: stock.symbol,
//                   value: stock.id,
//                 }))}
//                 showSearch={true}
//                 required
//               />
//             </Form.Item>
//             <Form.Item className="h-[30px]">
//               <EnglishDatePicker
//                 className="mt-[-4px]"
//                 label="Received Date (AD)"
//                 value={bonusDividendData?.transaction_date}
//                 onChange={(value) => handleDateChange("transaction_date", value)}
//                 required
//               />
//             </Form.Item>
//             <Form.Item name="quantity" className="h-[30px]">
//               <InputField
//                 label="Quantity"
//                 name="quantity"
//                 type="number"
//                 onChange={(value) => handleInputChange("quantity", value)}
//                 placeholder="Enter Quantity"
//                 required
//               />
//             </Form.Item>
//             <Form.Item name="price">
//               <InputField
//                 label="Price"
//                 name="price"
//                 type="number"
//                 onChange={(value) => handleInputChange("price", value)}
//                 placeholder="Enter Price"
//                 required
//               />
//             </Form.Item>
//           </div>
//         </div>

//         <div className="flex justify-end ">
//           <Buttons
//             color="primary"
//             label="Save Bonus Dividend"
//             variant=""
//             htmlType="submit"
//             loading={loading}
//             icon={<FaSave />}
//           />
//         </div>
//       </Form>
//     </div>
//   );
// };
// export default BonusDividendForm;

import { Form, message } from "antd";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { FaSave } from "react-icons/fa";

import { ADToBS } from "ad-bs-date-conversion";
import jwtAxios from "@crema/services/auth/jwt-auth";

import Buttons from "@/shared/components/Button";
import Selects from "@/shared/components/SelectField";
import InputField from "@/shared/components/ReusableInputs/InputFieldProps";
import EnglishDatePicker from "@/shared/components/EnglishDatePicker/EnglishDatePicker";

import { InvestorType, PortfolioDataType, Stock } from "@/utils/type";
import { Rules } from "./Rules";

interface BonusItems {
  investor: string | number | null;
  transaction_date: string;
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

  const [bonusDividendData, setBonusDividendData] = useState<BonusItems>({
    investor: "",
    transaction_date: "",
    stock: "",
    quantity: "",
    price: "",
    remarks: "",
  });

  const [stockList, setStockList] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch all investor data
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

  // Convert fetched investors into dropdown format
  useEffect(() => {
    if (investorData.length) {
      const formatted = investorData.map((investor) => ({
        label: investor.first_name,
        value: investor.id,
      }));
      setChooseInvestor(formatted);
    }
  }, [investorData]);

  // Fetch stock list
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

  // Populate form fields and state if in edit mode
  useEffect(() => {
    if (editData && chooseInvestor.length && investorData.length) {
      const matchedInvestor = chooseInvestor.find(
        (item) => item.value === editData.investor
      );
      const matchedStock = stockList.find(
        (item) => item.id === editData?.stockId
      );

      const initialData: BonusItems = {
        investor: matchedInvestor ? matchedInvestor.value : "",
        transaction_date: editData.date || "",
        stock: matchedStock?.id ?? "",
        quantity: editData.quantity?.toString() || "0",
        price: editData.price?.toString() || "0",
        remarks: editData.remarks || "",
      };

      setBonusDividendData(initialData); // ✅ Correct: object, not array

      form.setFieldsValue({
        investor: matchedInvestor,
        stock: matchedStock?.symbol,
        quantity: initialData.quantity,
        price: initialData.price,
        remarks: initialData.remarks,
      });
    }
  }, [editData, chooseInvestor, stockList, form, investorData]);

  const handleSelectChange = (e: {
    target: { name: string; value: string | number };
  }) => {
    const { name, value } = e.target;
    setBonusDividendData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInputChange = (field: string, value: string | number) => {
    setBonusDividendData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDateChange = (field: string, adDate: string) => {
    // You may convert to BS if needed
    setBonusDividendData((prev) => ({
      ...prev,
      [field]: adDate,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (editData) {
        const updated = bonusDividendData;
        const payload = {
          transaction_type: "BONUS",
          investor:
            typeof updated.investor === "object"
              ? updated.investor.value
              : updated.investor,
          stock: updated.stock,
          quantity: parseInt(updated.quantity),
          price: parseFloat(updated.price),
          remarks: updated.remarks || "",
        };

        await jwtAxios.patch(`/api/portfolio/bonus/${editData.id}/`, payload);
        message.success("Bonus Dividend updated successfully!");
        onCloseDrawer?.();
      } else {
        const payload = {
          ...bonusDividendData,
          transaction_type: "BONUS",
          quantity: parseInt(bonusDividendData.quantity),
          price: parseFloat(bonusDividendData.price),
        };
        console.log({ payload });
        const response = await jwtAxios.post("/api/portfolio/bonus/", payload);
        console.log({ response });
        message.success("Bonus Dividend saved successfully!");

        form.resetFields();
        setBonusDividendData({
          investor: 0,
          transaction_date: "",
          stock: "",
          quantity: "",
          price: "",
          remarks: "",
        });
      }
    } catch (error) {
      console.error("Error submitting bonus dividend:", error);
    } finally {
      setLoading(false);
    }
  };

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
          <div className="grid grid-cols-3 gap-6">
            <Form.Item
              name="investor"
              rules={Rules.investor}
              className="h-[35px]"
            >
              <Selects
                name="investor"
                label="Investor"
                placeholder="Select investor"
                value={bonusDividendData?.investor}
                onChange={(value) =>
                  handleSelectChange({
                    target: { name: "investor", value },
                  })
                }
                options={chooseInvestor}
                showSearch
                required
              />
            </Form.Item>

            <Form.Item className="h-[30px]">
              <Selects
                label="Stock"
                placeholder="Select stock"
                value={bonusDividendData.stock || undefined}
                onChange={(value) => handleInputChange("stock", value)}
                options={stockList.map((stock) => ({
                  label: stock.symbol,
                  value: stock.id,
                }))}
                showSearch
                required
              />
            </Form.Item>

            <Form.Item className="h-[30px]">
              <EnglishDatePicker
                className="mt-[-4px]"
                label="Received Date (AD)"
                value={bonusDividendData?.transaction_date}
                onChange={(value) =>
                  handleDateChange("transaction_date", value)
                }
                required
              />
            </Form.Item>

            <Form.Item name="quantity" className="h-[30px]">
              <InputField
                label="Quantity"
                name="quantity"
                type="number"
                onChange={(value) => handleInputChange("quantity", value)}
                placeholder="Enter quantity"
                required
              />
            </Form.Item>

            <Form.Item name="price">
              <InputField
                label="Price"
                name="price"
                type="number"
                onChange={(value) => handleInputChange("price", value)}
                placeholder="Enter price"
                required
              />
            </Form.Item>
          </div>
        </div>

        <div className="flex justify-end mt-4">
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
