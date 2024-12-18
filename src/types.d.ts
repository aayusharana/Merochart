declare module "nepali-datepicker-reactjs" {
    import React from "react";
  
    interface NepaliDatePickerProps {
      value: string;
      onChange: (value: string) => void;
      inputClassName?: string;
      options?: {
        calenderLocale?: string;
        valueLocale?: string;
      };
      icon?: React.ReactNode;
     
    }
  
    export const NepaliDatePicker: React.FC<NepaliDatePickerProps>;
  }
  
  declare module "nepali-date-converter" {
    export default class NepaliDate {
      constructor(
        date: Date | string | [number, number, number],
        month?: number,
        day?: number
      );
      getBS(): { year: number; month: number; date: number };
      getAD():Date| { year: number; month: number; date: number };
    }
  }
  