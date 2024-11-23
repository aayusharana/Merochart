import { useState } from "react";
import AppItems from "./AppItems";
import { IoApps } from "react-icons/io5";
import {
  DropDownWrapper,
  StyledHeaderAppIcon,
  StyledHeaderAppLink,
} from "./index.styled";

const AppHeaderItems = () => {
  const [isOpen, setIsOpen] = useState(false);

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

  return (
    <DropDownWrapper>
      <StyledHeaderAppLink
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer"
      >
        <StyledHeaderAppIcon>
          <IoApps />
        </StyledHeaderAppIcon>
      </StyledHeaderAppLink>
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-80 bg-gray-100 shadow-lg rounded-lg p-4 grid grid-cols-2 gap-4"
        >
          {items.map((item) => (
            <AppItems key={item.id} item={item} />
          ))}
        </div>
      )}
    </DropDownWrapper>
  );
};

export default AppHeaderItems;
