import styled from "styled-components";

export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px; 
  margin-bottom: 16px;
`;

export const InputLabel = styled.label`
  font-size: 14px; 
  font-weight: bold;
  color: #333; 
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

export const DateInput = styled.input`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.3s ease;
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.1);
  width: 334px;
  height: 32px;

  &:focus {
    outline: none;
    border-color: #24c3f0;
    box-shadow: 0 0 8px rgba(24, 195, 240, 0.5);
  }

  &:hover {
    border-color: #999;
  }
`;


export const CalendarContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between; 
  gap: 12px;
  padding: 8px;
`;

export const Title = styled.h1`
  font-size: 16px;
  font-weight: bold;
  color: #1e1e1e;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
`;
