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
    <nav className="flex items-center  bg-white p-1 rounded-lg shadow-lg w-full max-w-full">
      {items &&
        items.map((item) => (
          <div key={item.label} className="relative px-2">
            <a
              href={item.href}
              onClick={() => item.dropdownItems && handleDropdownToggle(item.label)}
              className="group flex items-center justify-between text-gray-900 hover:text-blue-600 px-2 py-2 rounded-md transition-all duration-200 ease-in-out"
            >
              <span className="relative">
                {item.label}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-400 transition-all duration-200 group-hover:w-full"></span>
              </span>
              {item.icon && <span className="ml-2 text-blue-500">{item.icon}</span>}
            </a>
            {item.dropdownItems && dropdownOpen === item.label && (
              <Dropdown dropdownItems={item.dropdownItems} label={''} />
            )}
          </div>
        ))}
    </nav>
  );
};

export default NavbarItem;
