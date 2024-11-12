import React, { useState } from 'react';
import {
  NavbarContainer,
  NavItem,
  NavLink,
} from './index.styled';
import Dropdown from './Dropdown';


interface NavbarProps {
  items: {
    label: string;
    href?: string;
    icon?: JSX.Element;
    dropdownItems?: { label: string; href: string }[];
  }[];
}
const NavbarItem: React.FC<NavbarProps> = ({ items }) => {
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);

  const handleDropdownToggle = (label: string) => {
    setDropdownOpen(dropdownOpen === label ? null : label);
  };

  return (
    <NavbarContainer>
      { items && items.map((item) => (
        
        <NavItem key={item.label}>
          <NavLink
            href={item.href}
            onClick={() => item.dropdownItems && handleDropdownToggle(item.label)}
          >
            {item.label} {item.icon && item.dropdownItems ? <span>{item.icon}</span> : null}
          </NavLink>
          {item.dropdownItems && dropdownOpen === item.label && (
            <Dropdown dropdownItems={item.dropdownItems} label={item.label}/>
          )}
        </NavItem>
      ))}
    </NavbarContainer>
  );
};

export default NavbarItem;