import { darken, lighten } from "polished";
import styled from "styled-components";

export const DropDownWrapper = styled.div`
  & .ant-dropdown-menu {
    display: grid;
    grid-template-columns: repeat(2, 1fr); /* 2 columns */
    gap: 16px; /* Add spacing between items */
    padding: 2px; /* Adjust padding for better layout */
    width: 320px; /* Set dropdown width to accommodate grid layout */

    @media screen and (min-width: ${({ theme }) => theme.breakpoints.sm}px) {
      width: auto;
    }
  }

   & .ant-dropdown-menu-item {
    display: flex;
    align-items: center;
    justify-content: start;
    height: auto; /* Allow the content to define the height */
    padding: 8px; /* Reduce padding */
    margin: 0;
  }
`;


export const StyledHeaderAppLink = styled.a`
  width: 100%;
  font-size: ${({ theme }) => theme.font.size.lg};
  border-radius: 0;
  padding: 18px 12px;
  color: ${({ theme }) => theme.palette.text.primary};
  display: flex;
  align-items: center;

  &:hover,
  &:focus {
    color: ${({ theme }) => theme.palette.text.primary};
    background-color: transparent;
  }

  @media screen and (min-width: ${({ theme }) => theme.breakpoints.md}px) {
    font-weight: ${({ theme }) => theme.font.weight.medium};
    text-transform: uppercase;
    margin-top: 0;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;

    background-color: ${({ theme }) =>
      theme.palette.background.default} !important;
    color: ${({ theme }) => theme.palette.text.secondary} !important;
    padding: 9px;
    border-radius: ${({ theme }) => theme.sizes.borderRadius.circle};
    border: 1px solid transparent;
    margin-left: 7.4px;
    margin-right: 7.4px;
    line-height: 1;

    &:hover,
    &:focus {
      color: ${({ theme }) => theme.palette.text.primary};
      background-color: ${({ theme }) =>
        lighten(0.005, theme.palette.background.default)};
      border-color: ${({ theme }) =>
        darken(0.1, theme.palette.background.default)};
    }
  }
`;

export const StyledHeaderAppIcon = styled.span`
  position: relative;
  display: none;

  @media screen and (min-width: ${({ theme }) => theme.breakpoints.md}px) {
    display: block;
  }
`;
