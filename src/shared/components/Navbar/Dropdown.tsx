import React from 'react';
import { DropdownMenu, DropdownItem } from './index.styled';

interface DropdownProps {
  dropdownItems: { label: string; href: string }[];
}

const Dropdown: React.FC<DropdownProps> = ({ dropdownItems }) => {
  return (
    <DropdownMenu>
      {dropdownItems.map((dropdownItem) => (
        <DropdownItem key={dropdownItem.label} href={dropdownItem.href}>
          {dropdownItem.label}
        </DropdownItem>
      ))}
    </DropdownMenu>
  );
};

export default Dropdown;
