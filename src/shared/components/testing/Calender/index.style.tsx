import styled from "styled-components";

export const CalendarContainer = styled.div`
  display: flex;
  padding: 10px;
  gap: 195px;
  justify-content: justify-between;
`;

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const InputLabel = styled.label`
  font-size: 18px;
  font-weight: bold;
align-items: center;
justify-content: center;
`;

export const DateInput = styled.input`
  padding: 8px 15px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  box-shadow: 2px 2px 6px rgba(0, 0, 0, 0.1);

  &:focus {
    outline: none;
    border-color: #24c3f0;
    box-shadow: 0 0 10px rgba(24, 195, 240, 0.5);
  }
`;

export const Title = styled.h1`
  font-size: 4px;
  font-weight: bold;
  color: #1e1e1e;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
`;
