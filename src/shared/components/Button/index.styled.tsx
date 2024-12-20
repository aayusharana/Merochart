import { Button } from "antd";
import styled, { css } from "styled-components";

export const StyledButton = styled(Button)`
  ${(props) =>
    props.color === "primary" &&
    css`
      background-color: #0e76ab !important;
      border-color: #0e76ab !important;
      color: white !important;
    `}

  ${(props) =>
    props.color === "danger" &&
    css`
      background-color: #ff4d4f !important;
      border-color: #ff4d4f !important;
      color: white !important;
    `}

  ${( props: { color?: string }) =>
    props.color === "success" && 
    css`
      background-color: #52c41a !important;
      border-color: #52c41a !important;
      color: white !important;
    `}

  ${(props) =>
    props.color === "default" &&
    css`
      background-color: #f0f0f0;
      border-color: #d9d9d9;
      color: black;
    `}
`;
