import React, { useState } from "react";
import EnglishDatePicker from "../EnglishDatePicker/EnglishDatePicker";
import NepaliDatePicker from "../NepaliDatePicker/NepaliDatePicker";
import { calendarFunctions } from "nepali-date-picker";

const DatePickerContainer: React.FC = () => {
    const [adDate, setAdDate] = useState<Date | null>(null);
    const [bsDate, setBsDate] = useState<{ year: number; month: number; day: number } | null>(null);

    const handleEnglishDateChange = (date: Date) => {
        setAdDate(date);
        const bsDateConverted = window.calendarFunctions.getBsDateByAdDate(
            date.getFullYear(),
            date.getMonth() + 1,
            date.getDate()
        );

        setBsDate({
            year: bsDateConverted.bsYear,
            month: bsDateConverted.bsMonth,
            day: bsDateConverted.bsDate,
        });
    };

    const handleNepaliDateChange = (date: { year: number; month: number; day: number }) => {
        setBsDate(date);
        const adDateConverted = calendarFunctions.getAdDateByBsDate(date.year, date.month, date.day);
        setAdDate(new Date(adDateConverted));
    };

    return (
        <div style={{ display: "flex", gap: "16px" }}>
            <EnglishDatePicker selectedDate={adDate} onDateChange={handleEnglishDateChange} />
            <NepaliDatePicker selectedDate={bsDate} onDateChange={handleNepaliDateChange} />
        </div>
    );
};

export default DatePickerContainer;
