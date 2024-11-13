import styled from "styled-components";
import { Checkbox } from "antd";

export const Container = styled.div`
  padding: 10px;
  background-color: #966289;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
  margin-bottom: 16px;
  display: inline-block;
`;

export const StyledCheckbox = styled(Checkbox)`
  display: inline-block;
  margin-right: 10px;
  padding: 5px 10px;
  font-size: 16px;
  cursor: pointer;

  /* You can add hover effect */
  &:hover {
    background-color: #966289;
  }
`;

export const Label = styled.span`
  font-weight: 500;
`;
