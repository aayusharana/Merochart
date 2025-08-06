import ReusableTable from "@/shared/components/TableCompo";
import { ColumnsType } from "antd/es/table";
import { useState } from "react";

interface BuyHoldingProps {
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

const BuyHolding: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;
    

    const columns: ColumnsType<BuyHoldingProps> = [
        {
            title: <span>SN</span>,
            key: "sn",
            render: (_: number, __: BuyHoldingProps, index: number) => {
                return <div>{(currentPage - 1) * pageSize + index + 1}</div>;
            },
        },
        {
            title: "Transaction Type",
            dataIndex: "transaction_type",
            key: "transaction_type",
        },
        { title: "Date", dataIndex: "date", key: "date" },
        { title: "Stock", dataIndex: "stock__symbol", key: "stock__symbol" },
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
    ]
  return (
    <>
        <div className=' text-lg font-semibold text-gray-700'>Buy</div>
        <ReusableTable<BuyHoldingProps>
            columns={columns}
            data={[]}
            loading={false}
            tableColor="green-900"
            hoverColor
            pagination={{
                current: currentPage,
                pageSize: pageSize,
                onChange: (page) => {
                    setCurrentPage(page);
                },
            }}
        />


    </>
  )
}

export default BuyHolding