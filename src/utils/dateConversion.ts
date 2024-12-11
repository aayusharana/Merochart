export const convertToEnglishNumerals = (value: string): string => {
  const nepaliToEnglishMap: Record<string, string> = {
    "०": "0",
    "१": "1",
    "२": "2",
    "३": "3",
    "४": "4",
    "५": "5",
    "६": "6",
    "७": "7",
    "८": "8",
    "९": "9",
  };

  return value
    .split("")
    .map((char) => nepaliToEnglishMap[char] || char)
    .join("");
};

export const zeroPad = (num: number, places: number): string =>
  String(num).padStart(places, "0");

export const formatDate = (day: number, month: number, year: number): string => {
  const formattedDay = day < 10 ? `0${day}` : day;
  const formattedMonth = month < 10 ? `0${month}` : month;
  return `${year}-${formattedMonth}-${formattedDay}`;
};
