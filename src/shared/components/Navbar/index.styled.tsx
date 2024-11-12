import styled from "styled-components";
export const NavbarContainer = styled.nav`
  display: flex;
  align-items: center;
  background-color: #f5f7fa;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 100vw;
  box-sizing: border-box;
`;
export const NavItem = styled.div`
  padding: 0.5rem 0;
  white-space: nowrap;
`;

export const NavLink = styled.a`
  color: #555;
  background: #222
  text-decoration: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  font-size: 1rem;

  &:hover {
    color: #2051e6;
  }
`;

export const DropdownMenu = styled.div`
  position: fixed;
  top: 85px;
  margin-top: 75px;
  min-width: 150px;
  border-radius: 4px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  z-index: 1000;
`;

export const DropdownItem = styled.a`
  color: #555;
  text-decoration: none;
  padding: 0.5rem 1rem;
  cursor: pointer;

  &:hover {
    background-color: #f0f0e4;
  }
`;
