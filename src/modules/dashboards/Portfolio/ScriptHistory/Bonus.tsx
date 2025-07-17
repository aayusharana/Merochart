// import { ColumnsType } from "antd/es/table";
// import { useEffect, useState } from "react";
// import { useSelector } from "react-redux";
// import jwtAxios from "@crema/services/auth/jwt-auth";
// import ReusableTable from "@/shared/components/TableCompo";
// import { PortfolioDataType, SectorType } from "@/utils/type";
// import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
// import { Drawer, message, Popconfirm } from "antd";
// import BonusDividendForm from "../../InvestmentSector/Transactions/BonusDividendForm";
// import { RootState } from "@/store/store";

// interface BonusStocksType {
//   id: number;
//   transaction_type: string;
//   stock: string;
//   quantity: number;
//   price: number;
//   remarks: string;
//   date: string;
//   shareholder: string;
//   wacc: number;
// }

// const Bouns: React.FC = () => {
//   const [loading, setLoading] = useState(false);
//   const [data, setData] = useState<BonusStocksType[]>([]);
//   const [editRecord, setEditRecord] = useState<BonusStocksType | null>(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [tableData, setTableData] = useState<BonusStocksType[]>([]);
//   const investorId = useSelector((state: RootState) => state.data.investor);
//   const pageSize = 10;

//   const handleDelete = async (id: number) => {
//     try {
//       await jwtAxios.delete(`/api/portfolio/bonus/${id}/`);
//       message.success("Deleted successfully");
//       setTableData((prev) => prev.filter((item) => item.id !== id));
//     } catch (error) {
//       message.error("Failed to delete");
//       console.error("Delete error:", error);
//     }
//   };
//   const handleEdit = (record: BonusStocksType) => {
//     setEditRecord(record);
//   };
//   const closeDrawer = () => setEditRecord(null);
//   const handleEditSuccess = () => {
//     closeDrawer();
//     fetchData();
//   };
//   const columns: ColumnsType<BonusStocksType> = [
//     {
//       title: <span>SN</span>,
//       key: "sn",
//       render: (_: number, __: BonusStocksType, index: number) => {
//         return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
//       },
//     },
//     {
//       title: "Transaction Type",
//       dataIndex: "transaction_type",
//       key: "transaction_type",
//     },
//     { title: "Stock", dataIndex: "stock", key: "stock" },
//     { title: "Quantity", dataIndex: "quantity", key: "quantity" },
//     { title: "Price", dataIndex: "price", key: "price" },

//     { title: "Date", dataIndex: "date", key: "date" },
//     { title: "WACC", dataIndex: "wacc", key: "wacc" },
//     { title: "Remarks", dataIndex: "remarks", key: "remarks" },
//     {
//       title: "Actions",
//       key: "actions",
//       render: (_, record) => (
//         <div className="flex gap-3">
//           <EditOutlined
//             className="text-blue-600 cursor-pointer"
//             onClick={() => handleEdit(record)}
//             onPointerEnterCapture={() => {}}
//             onPointerLeaveCapture={() => {}}
//           />
//           <Popconfirm
//             title="Are you sure to delete this item?"
//             onConfirm={() => handleDelete(record.id)}
//             okText="Yes"
//             cancelText="No"
//           >
//             <DeleteOutlined
//               className="text-red-600 cursor-pointer"
//               onPointerEnterCapture={() => {}}
//               onPointerLeaveCapture={() => {}}
//             />
//           </Popconfirm>
//         </div>
//       ),
//     },
//   ];

//   const fetchData = async () => {
//     setLoading(true);

//     try {
//       const response = await jwtAxios.get("/api/portfolio/bonus/?limit=100");
//       const res = await jwtAxios.get("/api/stock/?limit=880");
//       const stockData = res?.data?.results || [];

//       const idToSymbolMap = new Map(
//         stockData.map((item: SectorType) => [item.id, item.symbol])
//       );
//       const requiredData: PortfolioDataType[] = response?.data?.results || [];
//       const filteredData = requiredData
//         .filter((item) => item.transaction_type === "BONUS")
//         .map((item) => ({
//           id: item.id,
//           transaction_type: item.transaction_type,
//           stock: idToSymbolMap.get(item.stock),
//           stockId: item.stock,
//           quantity: item.quantity,
//           price: item.price,
//           remarks: item.remarks || "-",
//           date: item.transaction_date,
//           wacc: item.wacc,
//           shareholder: item.investor,
//         }));

//       setData(filteredData);
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // useEffect(() => {
//   //   const fetchData = async () => {
//   //     setLoading(true);

//   //     try {
//   //       const response = await jwtAxios.get("/api/portfolio/bonus/?limit=100");

//   //       const requiredData: BonusStocksType[] = response?.data?.results || [];
//   //       const filteredData = requiredData
//   //         .filter((item) => item.transaction_type === "BONUS")
//   //         .map((item) => ({
//   //           transaction_type: item.transaction_type,
//   //           stock: item.stock,
//   //           quantity: item.quantity,
//   //           price: item.price,
//   //           remarks: item.remarks || "-",
//   //         }));

//   //       setData(filteredData);
//   //     } catch (error) {
//   //       console.error("Error fetching data:", error);
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };
//   //   fetchData();
//   // }, []);

//   useEffect(() => {
//     if (!investorId) return;

//     const fetchData = async () => {
//       try {
//         const response = await jwtAxios.get(
//           `/api/portfolio/bonus/histories/?investor=${investorId}`
//         );
//         console.log({ response });
//         setTableData(response?.data);
//       } catch (error) {
//         console.error("Error fetching buy histories:", error);
//       }
//     };

//     fetchData();
//   }, [investorId]);

//   return (
//     <>
//       <ReusableTable<BonusStocksType>
//         columns={columns}
//         data={tableData}
//         loading={loading}
//         tableColor="pink-50"
//         hoverColor
//         pagination={{
//           current: currentPage,
//           pageSize: pageSize,
//           onChange: (page) => {
//             setCurrentPage(page);
//           },
//         }}
//       />
//       <Drawer
//         title="Edit Bonus Record"
//         open={!!editRecord}
//         onClose={closeDrawer}
//         width={720}
//         destroyOnClose
//       >
//         {editRecord && (
//           <BonusDividendForm
//             editData={editRecord}
//             onCloseDrawer={handleEditSuccess}
//           />
//         )}
//       </Drawer>
//     </>
//   );
// };

// export default Bouns;

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Drawer, message, Popconfirm } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";
import BonusDividendForm from "../../InvestmentSector/Transactions/BonusDividendForm";
import { RootState } from "@/store/store";
import { PortfolioDataType, SectorType } from "@/utils/type";

interface BonusStocksType {
  id: number;
  transaction_type: string;
  stock: string;
  quantity: number;
  price: number;
  remarks: string;
  date: string;
  shareholder: string;
  wacc: number;
}
const Bouns: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BonusStocksType[]>([]);
  const [editRecord, setEditRecord] = useState<BonusStocksType | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const investorId = useSelector((state: RootState) => state.data.investor);

  const handleDelete = async (id: number) => {
    try {
      await jwtAxios.delete(`/api/portfolio/bonus/${id}/`);
      message.success("Deleted successfully");
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      message.error("Failed to delete");
      console.error("Delete error:", error);
    }
  };

  console.log({ editRecord });

  const handleEdit = (record: BonusStocksType) => setEditRecord(record);
  const closeDrawer = () => setEditRecord(null);
  const handleEditSuccess = () => {
    closeDrawer();
    // fetchData();
  };
  console.log({ data });

  const columns: ColumnsType<BonusStocksType> = [
    {
      title: <span>SN</span>,
      key: "sn",
      render: (_: number, __: BonusStocksType, index: number) => (
        <div>{(currentPage - 1) * pageSize + index + 1}</div>
      ),
    },
    {
      title: "Transaction Type",
      dataIndex: "transaction_type",
      key: "transaction_type",
    },
    { title: "Stock", dataIndex: "stock", key: "stock" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "WACC", dataIndex: "wacc", key: "wacc" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex gap-3">
          <EditOutlined
            className="text-blue-600 cursor-pointer"
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="Are you sure to delete this item?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="text-red-600 cursor-pointer" />
          </Popconfirm>
        </div>
      ),
    },
  ];
  useEffect(() => {
    if (!investorId) return;
    const fetchInvestorHistory = async () => {
      try {
        const [investorWiseBonusRes, stockRes] = await Promise.all([
          jwtAxios.get(
            `/api/portfolio/bonus/histories/?investor=${investorId}`
          ),
          jwtAxios.get("/api/stock/?limit=100"),
        ]);

        console.log({ investorWiseBonusRes });

        const stockData = stockRes?.data?.results || [];

        const idToSymbolMap = new Map(
          stockData.map((item: SectorType) => [item.id, item.symbol])
        );

        const rawData: PortfolioDataType[] = investorWiseBonusRes?.data || [];
        const formattedData = rawData
          .filter((item) => item.transaction_type === "BONUS")
          .map((item) => ({
            id: item.id,
            transaction_type: item.transaction_type,
            stock: item.stock__symbol,
            stockId: item.stock,
            quantity: item.quantity,
            price: item.price,
            remarks: item.remarks || "-",
            date: item.transaction_date,
            wacc: item.wacc,
            shareholder: investorId,
          }));
        setData(formattedData);
      } catch (error) {
        console.error("Error fetching buy histories:", error);
      }
    };
    fetchInvestorHistory();
  }, [investorId]);
  return (
    <>
      <ReusableTable<BonusStocksType>
        columns={columns}
        data={data}
        loading={loading}
        tableColor="pink-50"
        hoverColor
        pagination={{
          current: currentPage,
          pageSize,
          onChange: (page) => setCurrentPage(page),
        }}
      />
      <Drawer
        title="Edit Bonus Record"
        open={!!editRecord}
        onClose={closeDrawer}
        width={720}
        destroyOnClose
      >
        {editRecord && (
          <BonusDividendForm
            editData={editRecord}
            onCloseDrawer={handleEditSuccess}
          />
        )}
      </Drawer>
    </>
  );
};
export default Bouns;
