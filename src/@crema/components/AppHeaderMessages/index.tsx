import { Dropdown, Menu } from "antd";
import { IoApps } from "react-icons/io5";
import AppItems from "./AppItems";
import {
  DropDownWrapper,
  StyledHeaderAppIcon,
  StyledHeaderAppLink,
} from "./index.styled";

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
      link: "/dashboards/investor",
    },
    {
      id: 204,
      image: "/assets/images/avatar/A25.jpg",
      name: "Technical",
      link: "/dashboards/technical",
    },
  ];

  const dropdownItems = items.map((item) => ({
    key: item.id,
    label: <AppItems key={item.id} item={item} />,
  }));

  return (
    <DropDownWrapper>
      <Dropdown
        menu={{ items: dropdownItems }}
        trigger={["click"]}
        overlayStyle={{ width: "auto", maxHeight: "fit-content", padding: "0" , zIndex: 1052 }}
      >

        <StyledHeaderAppLink className="cursor-pointer">
          <StyledHeaderAppIcon>
            <IoApps />
          </StyledHeaderAppIcon>
        </StyledHeaderAppLink>
      </Dropdown>
    </DropDownWrapper>
  );
};

export default AppHeaderItems;
