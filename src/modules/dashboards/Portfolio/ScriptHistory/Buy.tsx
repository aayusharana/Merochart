import ReusableTable from "@/shared/components/TableCompo";
import { RootState } from "@/store/store";
import { PortfolioDataType, SectorType } from "@/utils/type";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import jwtAxios from "@crema/services/auth/jwt-auth";
import { Drawer, message, Popconfirm } from "antd";
import { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import BuyForm from "../../InvestmentSector/Transactions/BuyForm";

import jwtAxios from "@crema/services/auth/jwt-auth";

interface BuyStocksType {
  id: number;
  transaction_type: string;
  stock: string;
  quantity: number;
  price: number;
  remarks: string;
  date: string;
  wacc: number;
  sebon_commission: number;
  dp_charge: number;
  total: number;
}

const Buy: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BuyStocksType[]>([]);
  const [editRecord, setEditRecord] = useState<BuyStocksType | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [tableData, setTableData] = useState<BuyStocksType[]>([]);
  const investorId = useSelector((state: RootState) => state.data.investor);

  const pageSize = 10;

  const handleDelete = async (id: number) => {
    try {
      await jwtAxios.delete(`/api/portfolio/buy/${id}/`);
      message.success("Deleted successfully");
      setData((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      message.error("Failed to delete");
      console.error("Delete error:", error);
    }
  };
  const handleEdit = (record: BuyStocksType) => {
    setEditRecord(record);
  };
  const closeDrawer = () => setEditRecord(null);
  const handleEditSuccess = () => {
    closeDrawer();
    fetchData();
  };

  const columns: ColumnsType<BuyStocksType> = [
    {
      title: <span>SN</span>,
      key: "sn",
      render: (_: number, __: BuyStocksType, index: number) => {
        return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
      },
    },
    {
      title: "Transaction Type",
      dataIndex: "transaction_type",
      key: "transaction_type",
    },
    { title: "Date", dataIndex: "date", key: "date" },
    { title: "Stock", dataIndex: "stock", key: "stock" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Price", dataIndex: "price", key: "price" },
    { title: "DP Charge ", dataIndex: "dp_charge", key: "dp_charge" },
    { title: "WACC", dataIndex: "wacc", key: "wacc" },
    {
      title: "Sebon_Commission",
      dataIndex: "sebon_commission",
      key: "sebon_commission",
    },

    { title: "Total", dataIndex: "total", key: "total" },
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

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await jwtAxios.get("/api/portfolio/buy/?limit=100");

      const res = await jwtAxios.get("/api/stock/?limit=880");

      const stockData = res?.data?.results || [];

      const idToSymbolMap = new Map(
        stockData.map((item: SectorType) => [item.id, item.symbol]),
      );

      const requiredData: PortfolioDataType[] = response?.data?.results || [];
      const filteredData = requiredData
        .filter((item) => item.transaction_type === "BUY")
        .map((item) => ({
          id: item.id,
          transaction_type: item.transaction_type,
          stock: idToSymbolMap.get(item.stock) as string,
          stockId: item.stock,
          quantity: item.quantity,
          price: item.price,
          remarks: item.remarks || "-",
          date: item.transaction_date,
          wacc: item.wacc,
          sebon_commission: item.sebon_commission,
          dp_charge: item.dp_charge,
          total: item.total,
          shareholder: item.investor,
        }));
      setData(filteredData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!investorId) return;

    const fetchData = async () => {
      try {
        const response = await jwtAxios.get(
          `/api/portfolio/buy/histories/?investor=${investorId}`,
        );
        console.log({ response });
        setTableData(response?.data);
      } catch (error) {
        console.error("Error fetching buy histories:", error);
      }
    };

    fetchData();
  }, [investorId]);

  return (
    <>
      <ReusableTable<BuyStocksType>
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
        title="Edit Buy Record"
        open={!!editRecord}
        onClose={closeDrawer}
        width={720}
        destroyOnClose
      >
        {editRecord && (
          <BuyForm editData={editRecord} onCloseDrawer={handleEditSuccess} />
        )}
      </Drawer>
    </>
  );
};

export default Buy;
