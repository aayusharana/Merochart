// import {
//   StyledCustomerFooterPagination,
//   StyledCustomerHeader,
//   StyledCustomerHeaderPagination,
//   StyledCustomerHeaderRight,
//   StyledCustomerInputView,
// } from "./index.styled";
import AppPageMeta from "@crema/components/AppPageMeta";
import AppsContainer from "@crema/components/AppsContainer";
import AppsContent from "@crema/components/AppsContainer/AppsContent";
import { useIntl } from "react-intl";
import CustomerComponent from "./CustomerComponent";
import { useGetDataApi } from "@crema/hooks/APIHooks";
import type { CustomersDataType } from "@crema/types/models/ecommerce/EcommerceApp";
import { useEffect, useState } from "react";

type OrderProps = {
  customers: CustomersDataType[];
  customerCount: number;
};
const Table = () => {
  const { messages } = useIntl();
  const [{ apiData, loading }] = useGetDataApi<OrderProps>(
    "/api/ecommerce/customers",
    undefined,
    {},
    false,
  );
  const [page, setPage] = useState<number>(1);
  const [search, setSearchQuery] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);

  const onChange = (page: number) => {
    setPage(page);
  };
  useEffect(() => {
    setQueryParams({ search, page });
  }, [search, page]);

  const onSearchOrder = (e: any) => {
    setSearchQuery(e.target.value);
    setPage(0);
  };

 
  

  return (
    <>
      <AppPageMeta title="Table"/>
      <AppsContainer
      title={messages["sidebar.app.dashboard.table"]as string}
      fullView
      type= "bottom"
      >
         {apiData?.customers && (
          <AppsContent
            key={"wrap1"}
            style={{
              paddingTop: 10,
              paddingBottom: 10,
            }}
          >
            <CustomerComponent loading={loading} customers={apiData?.customers} />
          </AppsContent>
        )}
        <div>hi</div>

      </AppsContainer>
    </>
  )
}

export default Table ; 
