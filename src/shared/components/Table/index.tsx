import { StyledCustomerTable } from "./index.styled";
import type { CustomersDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import type { ColumnsType } from "antd/es/table";


type Props = {
  customers: CustomersDataType[];
  loading: boolean;
};

const Table = ({ customers, loading }: Props) => {
  const columns: ColumnsType<CustomersDataType> = [
    // {
    //   title:"Index",
    //   key:"index",
    //   render: (text, record, index) => (page - 1) * 10 + index + 1,
    // },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Last Item",
      dataIndex: "lastItem",
      key: "lastItem",
    },
    {
      title: "Last Order",
      dataIndex: "lastOrder",
      key: "lastOrder",
    },
    {
      title: "Wallet Balance",
      dataIndex: "balance",
      key: "balance",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Join Date",
      dataIndex: "joinDate",
      key: "joinDate",
    },
  ];

  const expandableContent = (record: CustomersDataType) => {
    console.log(record);
    console.log("hellsdfosd");
    return (
      <div style={{
        padding: '10px',
        backgroundColor: '#f9f9f9',
        display: 'flex',
        gap: '20px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        alignItems: 'center'
      }}>
        <p style={{ margin: 0 }}><strong>Customer ID:</strong> {record.id}</p>
        <p style={{ margin: 0 }}><strong>Phone Number:</strong> {record.lastItem}</p>
        <p style={{ margin: 0 }}><strong>Additional Notes:</strong> {record.lastOrder}</p>
      </div>
    );
  };



  return (
    <>
      <StyledCustomerTable
        hoverColor
        columns={columns}
        data={customers}
        loading={loading}
        scroll={{ x: "auto" }}
        expandable={{
          expandedRowRender: expandableContent,
        }}
      // pagination={{
      //   pageSize: 5,
      // }}
      />
    </>
  );
};

export default Table;
