// import React from 'react';
// import { DropdownMenu, DropdownItem } from './index.styled';

// interface DropdownProps {
//   dropdownItems: { label: string; href: string }[];
// }

// const Dropdown: React.FC<DropdownProps> = ({ dropdownItems }) => {
//   return (
//     <DropdownMenu>
//       {dropdownItems.map((dropdownItem) => (
//         <DropdownItem key={dropdownItem.label} href={dropdownItem.href}>
//           {dropdownItem.label}
//         </DropdownItem>
//       ))}
//     </DropdownMenu>
//   );
// };

// export default Dropdown;

// import React from 'react';
// import { NavItem, NavLink } from './index.styled';

// interface DropdownProps {
//   dropdownItems: { label: string; href: string }[];
//   activeTab: string;
//   onTabClick: (label: string) => void;
// }

// const Dropdown: React.FC<DropdownProps> = ({ dropdownItems, activeTab, onTabClick }) => {
//   return (
//     <>
//       {dropdownItems.map((dropdownItem) => (
//         <NavItem key={dropdownItem.label}>
//           <NavLink
//             href={dropdownItem.href}
//             className={activeTab === dropdownItem.label ? 'active' : ''}
//             onClick={(e) => {
//               e.preventDefault();
//               onTabClick(dropdownItem.label);
//             }}
//           >
//             {dropdownItem.label}
//           </NavLink>
//         </NavItem>
//       ))}
//     </>
//   );
// };

// export default Dropdown;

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
