import  { useState } from "react";
import AppItems from "./AppItems";
import { IoApps } from "react-icons/io5";
import {
  DropDownWrapper,
  StyledHeaderMsgIcon,
  StyledHeaderMsgLink,
} from "./index.styled";

const AppHeaderItems = () => {
  const [isOpen, setIsOpen] = useState(false);

  const items = [
    {
      id: 201,
      image: "/assets/images/avatar/A19.jpg",
      name: "Portfolio",
    },
    {
      id: 202,
      image: "/assets/images/avatar/A15.jpg",
      name: "Dashboard",
    },
    {
      id: 203,
      image: "/assets/images/avatar/A21.jpg",
      name: "Invertor",
    },
    {
      id: 204,
      image: "/assets/images/avatar/A25.jpg",
      name: "Techenical",
    },
  ];

  return (
    <>
      <DropDownWrapper>
        <StyledHeaderMsgLink
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer"
        >
          <StyledHeaderMsgIcon>
            <IoApps />
          </StyledHeaderMsgIcon>
        </StyledHeaderMsgLink>
        {isOpen && (
          <div
            className="absolute right-0 mt-2 w-90 h-90 bg-gray-50 shadow-lg rounded-lg p-4 grid grid-cols-2 gap-0"
          >
            {items.map((item) => (
              <AppItems key={item.id} item={item} />
            ))}
          </div>
        )}
      </DropDownWrapper>
    </>
  );
};

export default AppHeaderItems;
