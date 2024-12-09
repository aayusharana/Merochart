import React from 'react';

interface DropdownProps {
  label: string;
  dropdownItems: { label: string; href: string }[];
}

const Dropdown: React.FC<DropdownProps> = ({ dropdownItems }) => {
  return (
    <div className="absolute top-12 left-0 mt-2 min-w-[150px] bg-white rounded-md shadow-lg z-10">
      {dropdownItems.map((dropdownItem, index) => (
        <a
          key={dropdownItem.label + index}
          href={dropdownItem.href}
          className="block text-gray-700 hover:bg-gray-200 px-4 py-2 cursor-pointer"
        >
          {dropdownItem.label}
        </a>
      ))}
    </div>
  );
};

export default Dropdown;
