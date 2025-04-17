import {
  // StyledCustomerFooterPagination,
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
import CustomerComponent from "@/shared/components/Table";
import { Input } from "antd";
import Toaster from "@/shared/components/Toaster";
import ServerSideTable from "@/shared/components/ServerSideTable";
import Card from "@/shared/components/Card";
import TabsPage from "../TabsPage";
import ModelPage from "../ModelPage";
import DropdownPage from "../DropdownPage";
import FormInput from "@/shared/components/Form";
import Selector from "@/shared/components/SearchableSelector";
import { ModalView } from "@/shared/components/Modal/ModelType";
import ResuableTablePage from "./ReusableTablePage";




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


  return (
    <>

      <ResuableTablePage />

      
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
                pageSize={4}
                count={apiData?.customerCount || 0}
                page={page}
                onChange={onChange}
                pagi
              />
            </StyledCustomerHeaderRight>
          </AppsContent>
        )}

      </AppsContainer>



      <div style={{ padding: '20px' }}>
        <h1> Server Side Pagination Table ::</h1>
        <ServerSideTable />
      </div>

      <div style={{ padding: '20px' }}>
        <h1> Toaster Test here... </h1>
        <div style={{
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Toaster text='Top right' type="success" message="Done" description="Here it is Top right Toaster" position="top-right" />
          <Toaster text="Error Toast" type="error" message="Error!" description="Something went wrong!" position="bottom-right" />

          <Toaster text="Success Toast" type="success" message="Success!" description="This is a success message" position="top-left" />
          <Toaster text="Bottom left" type="error" message="Danger!" description="Error !!" position="bottom-left" />
          <Toaster text="Bottom info" type="warning" message="Danger!" description="Error !!" position="bottom-left" />
          <Toaster text="top center" type="success" message="Success!" description="Done !!" position="top-center" />
          <Toaster text="Bottom center" type="success" message="Done!" description="Done !!" position="bottom-center" />
          <Toaster text="Dipa" type="success" message="Done!" description="Done !!" position="bottom-center" />
          <Toaster text="Anoj" type="success" message="Dude!" description="He is Hard working boy !!" position="bottom-center" />

          <Toaster text="Promise Toast" type="promise" message="Promise in progress..." description="Please wait..." position="top-right" />
        </div>
      </div>


      <div className="app" style={{ padding: '20px' }}>
        <h1>Resuable Card :::</h1>
        <div style={{
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <Card
            title="Heading here "
            description="you can put Discription here in this reusable card"
            image="https://t4.ftcdn.net/jpg/05/68/85/27/360_F_568852772_P4EmbKP8YPargzsPzNQAxUR1JIHFhMlt.jpg"
            location="Loacation"
            additionalInfo="Current Price: Rs. 150.25"
          />
          <Card
            title="Head"
            description="you can put Discription here in this reusable card."
            image="https://img.freepik.com/free-photo/financial-investment-bull-market_587448-5068.jpg"
            location="ITC"
            additionalInfo="Current Price: Rs .700.30"
          />
          <Card
            title="Headinf Of card "
            description="you can put Discription here in this reusable card."
            image="https://static.toiimg.com/thumb/msid-109150796,width-1280,height-720,resizemode-4/109150796.jpg"
            location="Location"
            additionalInfo="Current Price: Rs. 700.30"
          />
        </div>
        <div className="app" style={{ padding: '20px' }}>
          <h1>Resuable Tabs :::</h1>
          <div style={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '20px',
          }}>
            <TabsPage />
          </div>
        </div>
        <div className="app" style={{ padding: '20px' }}>
          <h1>Resuable Modal :::</h1>
          <div style={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '20px',
          }}>

            <ModelPage />
          </div>
        </div>

        <div style={{ padding: '20px' }}>
          <h1>Resuable Dropdown :::</h1>
          <div style={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: '20px',

          }}>
            <DropdownPage />
          </div>
        </div>
        <div className="">
          <FormInput />
        </div>
        <div className="">
          <Selector />
        </div>

      </div>
      <div className="">
        <ModalView open={false} cancelFn={() => { }} />
      </div>
      <div className=" text-green-700 font-bold text-2xl">ayusha Rana...

        <div className="">
          
        </div>
      </div>
    </>
  )
}

export default TablePage;
