import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Drawer, message, Popconfirm } from "antd";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import ReusableTable from "@/shared/components/TableCompo";
import SellForm from "../../InvestmentSector/Transactions/SellForm";
import jwtAxios from "@crema/services/auth/jwt-auth";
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
        try {
          const response = await jwtAxios.get(
            `/api/portfolio/sell/histories/?investor=${investorId}`,
          );
          const data = response?.data;
          setTableData(response?.data);
          setData(response?.data);
        } catch (error) {
          console.error("Error fetching buy histories:", error);
        }
      };
    useEffect(() => {
      if (!investorId) return;
  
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
    { title: "Stock", dataIndex: "stock__symbol", key: "stock__symbol" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "Date", dataIndex: "transaction_date", key: "transaction_date" },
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
    < >
    
      <ReusableTable<SellStocksType>
        columns={columns}
        data={tableData}
        loading={loading}
        tableColor="blue-900"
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