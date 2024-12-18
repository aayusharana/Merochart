

export const nepaliMonths = [
 "बैशाख"," जेठ","असार","श्रावण"," भदौ",
 "आश्विन","कात्तिक","मङ्सिर","पुस","माघ"," फागुन"," चैत्र"
];

export const englishMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const convertNepaliToEnglishDigits = (nepaliDate: string): string => {
  const nepaliDigits = "०१२३४५६७८९";
  const englishDigits = "0123456789";

  return nepaliDate
    .split("")
    .map((char) => {
      const index = nepaliDigits.indexOf(char);
      return index !== -1 ? englishDigits[index] : char;
    })
    .join("");
};