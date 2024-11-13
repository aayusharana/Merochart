// import { StyledCustomerTable } from "../index.styled";
// import type { CustomersDataType } from "@crema/types/models/ecommerce/EcommerceApp";
// import type { ColumnsType } from "antd/es/table";

// type Props = {
//   customers: CustomersDataType[];
//   loading: boolean;
// };
// const CustomerComponent = ({ customers, loading }: Props) => {
//   const columns: ColumnsType<CustomersDataType> = [
//     {
//       title: "Name",
//       dataIndex: "name",
//       key: "name",
//     },
//     {
//       title: "Email",
//       dataIndex: "email",
//       key: "email",
//     },
//     {
//       title: "Last Item",
//       dataIndex: "lastItem",
//       key: "lastItem",
//     },
//     {
//       title: "Last Order",
//       dataIndex: "lastOrder",
//       key: "lastOrder",
//     },

//     {
//       title: "Wallet Balance",
//       dataIndex: "balance",
//       key: "balance",
//     },
//     {
//       title: "Address",
//       dataIndex: "address",
//       key: "address",
//     },
//     {
//       title: "Join Date",
//       dataIndex: "joinDate",
//       key: "joinDate",
//     },

//   ];
//   return (
//     <StyledCustomerTable
//       hoverColor
//       data={customers}
//       columns={columns}
//       loading={loading}
//       scroll={{ x: "auto" }}
//     />
//   );
// };

// export default CustomerComponent;
