declare module 'nepali-date-picker' {
    const calendarFunctions: {
      getNepaliNumber: (number: number) => string;
      getNumberByNepaliNumber: (nepaliNumber: string) => number;
      getAdDateByBsDate: (bsYear: number, bsMonth: number, bsDate: number) => string;
      getBsMonthDays: (bsYear: number, bsMonth: number) => number;
      getBsDateByAdDate: (adYear: number, adMonth: number, adDate: number) => {
        bsYear: number;
        bsMonth: number;
        bsDate: number;
      };
      getBsYearByAdDate: (adYear: number, adMonth: number, adDate: number) => number;
      getBsMonthByAdDate: (adYear: number, adMonth: number, adDate: number) => number;
      bsDateFormat: (
        dateFormatPattern: string,
        bsYear: number,
        bsMonth: number,
        bsDate: number,
        day: number
      ) => string;
      parseFormattedBsDate: (
        dateFormat: string,
        dateFormattedText: string
      ) => {
        bsYear: number;
        bsMonth: number;
        bsDate: number;
        bsDay: number;
        
      };
    };
  
    export { calendarFunctions };
  }
  