import styled from "styled-components";

// Wrapper to ensure consistent spacing and layout
export const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px; /* Consistent gap for both calendars */
  margin-bottom: 16px;
`;

// Label with balanced font size and alignment
export const InputLabel = styled.label`
  font-size: 14px; /* Common size for both labels */
  font-weight: bold;
  color: #333; /* Neutral color for readability */
  display: flex;
  align-items: center;
  justify-content: flex-start;
`;

// Input styles for balanced focus and hover effects
export const DateInput = styled.input`
  padding: 10px 12px; /* Slightly increased padding for uniformity */
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px; /* Common font size for inputs */
  transition: all 0.3s ease;
  box-shadow: 1px 1px 4px rgba(0, 0, 0, 0.1);

  &:focus {
    outline: none;
    border-color: #24c3f0; /* Bright color for focus indication */
    box-shadow: 0 0 8px rgba(24, 195, 240, 0.5);
  }

  &:hover {
    border-color: #999; /* Slight hover effect for interaction */
  }
`;

// Wrapper for Calendar when additional components are needed
export const CalendarContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between; /* Ensures content is well-aligned */
  gap: 12px;
  padding: 8px;
`;

// Title for additional sections (optional, can be removed if unnecessary)
export const Title = styled.h1`
  font-size: 16px;
  font-weight: bold;
  color: #1e1e1e;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
`;
