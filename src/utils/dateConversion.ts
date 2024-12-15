import NepaliDate from "nepali-date-converter";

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

const nepaliMonths = [
  'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
  'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra',
];

// Convert AD to BS using NepaliDate
export const adToBs = (dateAD: string): string => {
  const date = new Date(dateAD); // Convert AD date string to Date object
  const nepaliDate = new NepaliDate(date); // Create NepaliDate object for AD date
  const bs = nepaliDate.getBS(); // Get the BS date as an object
  const monthIndex = bs.month;
  const monthName = nepaliMonths[monthIndex];// Get Nepali month name (0-based index)
  return `${monthName} ${bs.date}, ${bs.year}`; // Format and return BS date
};

export const bsToAd = (dateBS: string): string => {
  // Parse the Nepali date (assuming format 'YYYY-MM-DD')
  const [nepaliYear, nepaliMonth, nepaliDay] = dateBS.split('-').map(Number);

  // Check if the parsed values are valid numbers
  if (isNaN(nepaliYear) || isNaN(nepaliMonth) || isNaN(nepaliDay)) {
    throw new Error(`Invalid Nepali date format: ${dateBS}`);
  }

  // Construct the NepaliDate object
  const nepaliDate = new NepaliDate([nepaliYear, nepaliMonth, nepaliDay]);

  // Convert to AD and return as 'YYYY-MM-DD' format
  const adDate = nepaliDate.getAD();
  return adDate.toISOString().split('T')[0];
};


