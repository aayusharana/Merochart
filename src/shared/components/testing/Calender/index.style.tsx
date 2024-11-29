import styled from "styled-components";

export const CalendarContainer = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0px 8px 20px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  margin: 0 auto;
  gap: 30px;

`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const InputLabel = styled.label`
  font-size: 20px;
  font-weight: 600;
  justify-content: center;
align-items: center;
display: flex;
  color: #333;
`;

export const InputField = styled.input`

  padding: 20px;
  border: 4px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  &:focus {
    outline: none;
    border-color: #24f0e2;
    box-shadow: 0 0 20px rgba(24, 144, 255, 0.5);
  }
`;
