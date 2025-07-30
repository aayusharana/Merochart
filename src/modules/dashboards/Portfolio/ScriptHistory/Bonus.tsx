import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Drawer, message, Popconfirm } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { ColumnsType } from "antd/es/table";
import jwtAxios from "@crema/services/auth/jwt-auth";
import ReusableTable from "@/shared/components/TableCompo";
import BonusDividendForm from "../../InvestmentSector/Transactions/BonusDividendForm";
import { RootState } from "@/store/store";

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
  const [tableData, setTableData] = useState<BonusStocksType[]>([]);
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
  const handleEdit = (record: BonusStocksType) => setEditRecord(record);
  const closeDrawer = () => setEditRecord(null);
  const handleEditSuccess = () => {
    closeDrawer();
    // fetchData();
  };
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
    { title: "Date", dataIndex: "transaction_date", key: "transaction_date" },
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
            onPointerEnterCapture={() => {}}
            onPointerLeaveCapture={() => {}}
          />
          <Popconfirm
            title="Are you sure to delete this item?"
            onConfirm={() => handleDelete(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <DeleteOutlined className="text-red-600 cursor-pointer"
            onPointerEnterCapture={() => {}}
            onPointerLeaveCapture={() => {}} />
          </Popconfirm>
        </div>
      ),
    },
  ];
  const fetchData = async () => {
      try {
        const response = await jwtAxios.get(
          `/api/portfolio/bonus/histories/?investor=${investorId}`,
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
