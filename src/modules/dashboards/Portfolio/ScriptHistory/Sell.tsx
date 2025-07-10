import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Drawer, message, Popconfirm } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import ReusableTable from "@/shared/components/TableCompo";
import SellForm from "../../InvestmentSector/Transactions/SellForm";

import jwtAxios from "@crema/services/auth/jwt-auth";

import { PortfolioDataType, SectorType } from "@/utils/type";
import { ColumnsType } from "antd/es/table";
import { RootState } from "@/store/store";

interface SellStocksType {
  id: number;
  transaction_type: string;
  stock: string;
  quantity: number;
  price: number;
  remarks: string;
  date?: string;
  wacc: number;
  sebon_commission: number;
  dp_charge: number;
  total: number;
  investor: number;
  stockId: number;
}

const Sell: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SellStocksType[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [editDrawerVisible, setEditDrawerVisible] = useState(false);
  const [tableData, setTableData] = useState<SellStocksType[]>([]);
  const [editRecord, setEditRecord] = useState<SellStocksType | null>(null);
  const investorId = useSelector((state: RootState) => state.data.investor);
  const pageSize = 10;

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await jwtAxios.get("/api/portfolio/sell/?limit=100");
      const res = await jwtAxios.get("/api/stock/?limit=880");

      const stockData = res?.data?.results || [];

      const idToSymbolMap = new Map(
        stockData.map((item: SectorType) => [item.id, item.symbol]),
      );
      const requiredData: PortfolioDataType[] = response?.data?.results || [];
      const filteredData = requiredData
        .filter((item) => item.transaction_type === "SELL")
        .map((item) => ({
          id: item.id,
          transaction_type: item.transaction_type,
          stockId: item.stock,
          stock: idToSymbolMap.get(item.stock),
          quantity: item.quantity,
          shareholder: item.investor,
          price: item.price,
          remarks: item.remarks || "-",
          date: item.transaction_date,
          wacc: item.wacc,
          sebon_commission: item.sebon_commission,
          dp_charge: item.dp_charge,
          total: item.total,
        }));

      setData(filteredData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (!investorId) return;

    const fetchData = async () => {
      try {
        const response = await jwtAxios.get(
          `/api/portfolio/sell/histories/?investor=${investorId}`,
        );
        console.log({ response });
        setTableData(response?.data);
      } catch (error) {
        console.error("Error fetching buy histories:", error);
      }
    };

    fetchData();
  }, [investorId]);

  const handleDelete = async (record: SellStocksType) => {
    try {
      await jwtAxios.delete(`/api/portfolio/sell/${record.id}/`);
      message.success("Transaction deleted!");
      setData((prev) => prev.filter((item) => item.id !== record.id));
    } catch (err) {
      console.error("Delete error:", err);
      message.error("Failed to delete transaction.");
    }
  };

  const columns: ColumnsType<SellStocksType> = [
    {
      title: "SN",
      key: "sn",
      render: (_: number, __: SellStocksType, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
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
    {
      title: "Sebon Commission",
      dataIndex: "sebon_commission",
      key: "sebon_commission",
    },
    { title: "DP Charge", dataIndex: "dp_charge", key: "dp_charge" },
    { title: "Total", dataIndex: "total", key: "total" },
    { title: "Remarks", dataIndex: "remarks", key: "remarks" },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <div className="flex gap-4">
          <EditOutlined
            className="text-blue-500 cursor-pointer"
            onClick={() => {
              setEditRecord(record);
              setEditDrawerVisible(true);
            }}
            onPointerEnterCapture={() => {}}
            onPointerLeaveCapture={() => {}}
          />
          <Popconfirm
            title="Delete this transaction?"
            onConfirm={() => handleDelete(record)}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined
              className="text-red-600 cursor-pointer"
              onPointerEnterCapture={() => {}}
              onPointerLeaveCapture={() => {}}
            />
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <>
      <ReusableTable<SellStocksType>
        columns={columns}
        data={tableData}
        loading={loading}
        tableColor="pink-50"
        hoverColor
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          onChange: (page) => {
            setCurrentPage(page);
          },
        }}
      />

      <Drawer
        title="Edit Sell Transaction"
        placement="right"
        width={700}
        onClose={() => {
          setEditDrawerVisible(false);
          setEditRecord(null);
        }}
        open={editDrawerVisible}
      >
        {editRecord && (
          <SellForm
            editData={editRecord}
            onCloseDrawer={() => {
              setEditDrawerVisible(false);
              setEditRecord(null);
              fetchData();
            }}
          />
        )}
      </Drawer>
    </>
  );
};

export default Sell;
