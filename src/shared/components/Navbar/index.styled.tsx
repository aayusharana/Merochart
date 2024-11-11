// import styled from 'styled-components';

// export const NavbarContainer = styled.nav`
//   display: flex;
//   align-items: center;
//   background-color: #2051e6;
//   padding: 0.5rem 1rem;
// `;

// export const NavItem = styled.div`
//   position: relative;
//   margin-right: 1.5rem;
// `;

// export const NavLink = styled.a`
//   color: #fff;
//   text-decoration: none;
//   padding: 0.5rem 1rem;
//   cursor: pointer;

//   &:hover {
//     background-color: #444;
//   }
// `;

// export const DropdownMenu = styled.div`
//   position: absolute;
//   top: 150%;
//   left: 0;
//   background-color: #2051e6;
//   min-width: 150px;
//   border-radius: 4px;
//   box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
//   display: flex;
//   flex-direction: column;
//   z-index: 1000;
// `;

// export const DropdownItem = styled.a`
//   color: #fff;
//   text-decoration: none;
//   padding: 0.5rem 1rem;
//   cursor: pointer;

//   &:hover {
//     background-color: #555;
//   }
// `;
import styled from 'styled-components';

export const NavbarContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f7fa; /* Light background color */
  padding: 0.5rem;
  border-radius: 8px; /* Rounded corners */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const NavItem = styled.div`
  margin: 0 1.5rem;
  padding: 0.5rem 0;
`;

export const NavLink = styled.a`
  color: #555; /* Gray text */
  text-decoration: none;
  font-size: 1rem;
  cursor: pointer;
  position: relative;

  &:hover {
    color: #2051e6; /* Blue color on hover */
  }

  /* Active state with blue underline */
  &.active {
    color: #2051e6; /* Active text color */
  }

  &.active::after {
    content: "";
    position: absolute;
    bottom: -8px; /* Position the underline */
    left: 0;
    right: 0;
    height: 2px;
    background-color: #2051e6; /* Blue underline */
    border-radius: 2px;
  }
`;
