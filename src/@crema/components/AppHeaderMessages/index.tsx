import { Dropdown } from "antd";
import { IoApps } from "react-icons/io5";

import AppItems from "./AppItems";
import { StyledHeaderAppIcon, StyledHeaderAppLink } from "./index.styled";

const AppHeaderItems = () => {
  const items = [
    {
      id: 1,
      image: "/assets/logo512.png",
      name: "Screener",
      link: "https://nepsetrends.com/",
    },
    {
      id: 2,
      image: "/assets/logo512.png",
      name: "Technical Chart",
      link: "https://nepsetrends.com/technical/charts/",
    },
  ];

  const dropdownItems = items.map((item) => ({
    key: item.id,
    label: <AppItems key={item.id} item={item} />,
  }));

  return (
    <div>
      <Dropdown
        menu={{ items: dropdownItems }}
        trigger={["click"]}
        overlayStyle={{ zIndex: 1052 }}
        overlayClassName={"appHeader-icondropdown"}
      >
        <StyledHeaderAppLink className="cursor-pointer">
          <StyledHeaderAppIcon>
            <IoApps />
          </StyledHeaderAppIcon>
        </StyledHeaderAppLink>
      </Dropdown>
    </div>
  );
};

export default AppHeaderItems;
