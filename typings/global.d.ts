export {}; // This ensures the file is treated as a module.

declare global {
  interface Window {
    calendarFunctions: {
      getBsDateByAdDate: (
        adYear: number,
        adMonth: number,
        adDate: number
      ) => { bsYear: number; bsMonth: number; bsDate: number; bsDay: number };
      // Add other functions as needed
    };
  }
}
