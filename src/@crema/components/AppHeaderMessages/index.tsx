import { Dropdown, Menu } from "antd";
import { IoApps } from "react-icons/io5";
import AppItems from "./AppItems";
import { StyledHeaderAppIcon, StyledHeaderAppLink } from "./index.styled";
// import { DropDownWrapper } from "@crema/core/theme/GlobalStyle";

const AppHeaderItems = () => {
  const items = [
    {
      id: 201,
      image: "/assets/images/avatar/A19.jpg",
      name: "Portfolio",
      link: "/Portfolio/dashboards",
    },
    {
      id: 202,
      image: "/assets/images/avatar/A15.jpg",
      name: "Financial",
      link: "/Financial/dashboards",
    },
    {
      id: 203,
      image: "/assets/images/avatar/A21.jpg",
      name: "Investor",
      link: "/Investor/dashboards",
    },
    {
      id: 204,
      image: "/assets/images/avatar/A25.jpg",
      name: "Technical",
      link: "/Technical/dashboards/expenses",
    },
  ];

  const dropdownItems = items.map((item) => ({
    key: item.id,
    label: <AppItems key={item.id} item={item} />,
  }));

  return (
    <div>
      {/* <Dropdown
        menu={{ items: dropdownItems }}
        trigger={["click"]}
        overlayStyle={{ zIndex: 1052 }}
        overlayClassName={"appHeader-icondropdown"}
      > */}
        <StyledHeaderAppLink className="cursor-pointer">
          <StyledHeaderAppIcon>
            <IoApps />
          </StyledHeaderAppIcon>
        </StyledHeaderAppLink>
      {/* </Dropdown> */}
    </div>
  );
};

export default AppHeaderItems;
