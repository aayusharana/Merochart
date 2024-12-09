import React, { useState } from 'react';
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
    <nav className="flex items-center bg-gray-100 p-2 rounded-lg shadow-md w-full max-w-full box-border">
      {items &&
        items.map((item) => (
          <div key={item.label} className="relative px-2">
            <h3 className="text-sm font-bold">
            <a
              href={item.href}
              onClick={() => item.dropdownItems && handleDropdownToggle(item.label)}
              className="flex items-center text-gray-700 hover:text-blue-500 px-4 py-2  cursor-pointer"
            >
              {item.label}
              {item.icon && item.dropdownItems && <span className="ml-2">{item.icon}</span>}
            </a>
            </h3>
            {item.dropdownItems && dropdownOpen === item.label && (
              <Dropdown dropdownItems={item.dropdownItems} label={''} />
            )}
          </div>
        ))}
    </nav>
  );
};

export default NavbarItem;
