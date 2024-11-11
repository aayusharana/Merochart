import NavbarItem from '../../../shared/components/Navbar';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    dropdownItems: [
      { label: 'KYC Update', href: '' },
      { label: 'Live Market', href: '' },
      { label: 'Market Research', href: '' },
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

