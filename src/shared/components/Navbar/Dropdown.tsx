import React from "react";
import { DropdownMenu, DropdownItem } from "./index.styled";

interface DropdownProps {
  label: string;
  dropdownItems: { label: string; href: string }[];
}

const Dropdown: React.FC<DropdownProps> = ({ dropdownItems }) => {
  console.log("items", dropdownItems);
  return (
    
      <DropdownMenu>
        {dropdownItems.map((dropdownItem, index) => (
          <DropdownItem
            key={dropdownItem.label + index}
            href={dropdownItem.href}
          >
            {dropdownItem.label}
          </DropdownItem>
        ))}
      </DropdownMenu>
    
  );
};

export default Dropdown;
