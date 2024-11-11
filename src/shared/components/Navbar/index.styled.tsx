// index.styled.tsx
import styled from 'styled-components';

export const NavbarContainer = styled.nav`
  display: flex;
  align-items: center;
  background-color: #333;
  padding: 0.5rem 1rem;
`;

export const NavItem = styled.div`
  position: relative;
  margin-right: 1.5rem;
`;

export const NavLink = styled.a`
  color: #fff;
  text-decoration: none;
  padding: 0.5rem 1rem;
  cursor: pointer;

  &:hover {
    background-color: #444;
  }
`;

export const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background-color: #444;
  min-width: 150px;
  border-radius: 4px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1000;
`;

export const DropdownItem = styled.a`
  color: #fff;
  text-decoration: none;
  padding: 0.5rem 1rem;
  cursor: pointer;

  &:hover {
    background-color: #555;
  }
`;
