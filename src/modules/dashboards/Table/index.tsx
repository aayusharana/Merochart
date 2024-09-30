import {
  StyledCustomerFooterPagination,
  StyledCustomerHeader,
  StyledCustomerHeaderPagination,
  StyledCustomerHeaderRight,
  StyledCustomerInputView,
} from "./index.styled";
import AppPageMeta from "@crema/components/AppPageMeta";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import AppsHeader from "@crema/components/AppsContainer/AppsHeader";
import { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import type { CustomersDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import CustomerComponent from "@components/Table";
import { Input } from "antd";
import Toaster from "@components/Toaster";
import ServerSideTable from "@components/ServerSideTable";

type OrderProps = {
  customers: CustomersDataType[];
  customerCount: number;
};
const TablePage = () => {

  const { messages } = useIntl();
  const [{ apiData, loading }, { setQueryParams }] = useGetDataApi<OrderProps>(
    "/api/ecommerce/customers",
    undefined,
    {},
    false,
  );
  const [page, setPage] = useState<number>(1);
  const [search, setSearchQuery] = useState("");

  const onChange = (page: number) => {
    setPage(page);
  };
  useEffect(() => {
    setQueryParams({ search, page });
  }, [search, page]);

  const onSearchContent = (e: any) => {
    setSearchQuery(e.target.value);
    setPage(0);
  };
  // const handleOk = () => {
  //   setIsModalVisible(false);
  // };

  // const handleCancel = () => {
  //   setIsModalVisible(false);
  // };

  return (
    <>
      <AppPageMeta title="Table" />
      <AppsContainer
        title={messages["sidebar.app.dashboard.table"] as string}
        fullView
        type="bottom"
      >
        <AppsHeader key={"wrap"}>
          <StyledCustomerHeader>
            <StyledCustomerInputView>
              <Input
                id="user-name"
                placeholder="Search"
                type="search"
                onChange={onSearchContent}
              />
            </StyledCustomerInputView>

          </StyledCustomerHeader>
        </AppsHeader>

        {apiData?.customers && (
          <AppsContent
            key={"wrap1"}
            style={{
              paddingTop: 10,
              paddingBottom: 10,
            }}
          >
            <CustomerComponent loading={loading} customers={apiData?.customers} />
            <StyledCustomerHeaderRight>
              <StyledCustomerHeaderPagination
                pageSize={10}
                count={apiData?.customerCount || 0}
                page={page}
                onChange={onChange}
              />
            </StyledCustomerHeaderRight>
          </AppsContent>
        )}

      </AppsContainer>

    

      <div style={{ padding: '20px' }}>
        <h1> Toaster Test here... </h1>
        <div style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Toaster type="success" message="Success!" description="This is a success message" position="top-left" />
          <Toaster type="error" message="Error!" description="Something went wrong!" position="bottom-right" />
          <Toaster type="promise" message="Promise in progress..." description="This will resolve soon." position="top-right" />
        </div>

        <div>
        <ServerSideTable />
        </div>
      </div>
    </>
  )
}

export default TablePage;
