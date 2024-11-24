declare module 'nepali-date' {
    export default class NepaliDate {
        constructor(yearOrDate: number | Date, month?: number, day?: number);

        getYear(): number;
        getMonth(): number;
        getDate(): number;
        toJsDate(): Date;
    }
}
