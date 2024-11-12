import { HiMiniChevronDown } from "react-icons/hi2";
import NavbarItem from '../../../shared/components/Navbar';
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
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
    label: 'Products',
    icon: <HiMiniChevronDown  />,
    dropdownItems: [
      { label: 'Product A', href: '' },
      { label: 'Product B', href: '' },
    ],
  },

  { label: 'Contact', href: '/contact' },
];

function Navbar() {
  return (
    <div>
      <NavbarItem items={navItems} />
    </div>
  );
}

export default Navbar;

