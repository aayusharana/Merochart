import { Button } from "antd";
import styled, { css } from "styled-components";

export const StyledButton = styled(Button)`
  ${(props) =>
    props.color === "primary" &&
    css`
      background-color: #1890ff;
      border-color: #1890ff;
      color: white;
    `}

  ${(props) =>
    props.color === "danger" &&
    css`
      background-color: #ff4d4f;
      border-color: #ff4d4f;
      color: white;
    `}

  ${(props) =>
    props.color === "success" &&
    css`
      background-color: #52c41a;
      border-color: #52c41a;
      color: white;
    `}

  ${(props) =>
    props.color === "default" &&
    css`
      background-color: #f0f0f0;
      border-color: #d9d9d9;
      color: black;
    `}
`;