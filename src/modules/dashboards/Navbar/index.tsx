import { HiMiniChevronDown } from "react-icons/hi2";
import NavbarItem from '../../../shared/components/Navbar';
const navItems = [
  { label: 'Dashboard', href: '/' },
  { label: 'Portfolio', href: '/about' },
  {
    label: 'Services',
    icon: < HiMiniChevronDown/>,
    dropdownItems: [
      { label: 'KYC Update', href: '' },
      { label: 'Live Market', href: '' },
      { label: 'Market Research', href: '' },
    ],
  },
  {
    label: 'Markets',
    icon: <HiMiniChevronDown  />,
    dropdownItems: [
      { label: 'Product A', href: '' },
      { label: 'Product B', href: '' },
    ],
  },
  
  { label: 'Contact', href: '/contact' },
  {
    label: 'Account',
    icon: <HiMiniChevronDown  />,
    dropdownItems: [
      { label: 'Profile Settings', href: '' },
      { label: 'Security Settings', href: '' },
    ],
  },
];

function Navbar() {
  return (
    <div>
      <NavbarItem items={navItems} />
    </div>
  );
}

export default Navbar;

