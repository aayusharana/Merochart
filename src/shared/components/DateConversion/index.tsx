import NepaliDate from "nepali-date";

    export const convertToAD = (dateBS: any) => {
        const [year, month, day] = dateBS.split('-').map(Number);
        const nepaliDate = new NepaliDate(year, month - 1, day);
        const adDate = nepaliDate.toJsDate();
        return adDate.toISOString().split('T')[0];
    };
    
    export const convertToBS = (dateAD: any) => {
        try {
            const date = new Date(dateAD);
            const nepaliDate = new NepaliDate(date);
            const monthName = nepaliMonths[nepaliDate.getMonth()];
            return `${monthName} ${nepaliDate.getDate()}, ${nepaliDate.getYear()}`;
          } catch (error) {
            console.error('Error converting date:', error);
            return '';
          }
    };
    
    const nepaliMonths = [
        'Baishakh', 'Jestha', 'Ashadh', 'Shrawan', 'Bhadra', 'Ashwin',
        'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun', 'Chaitra'
    ];
    
      
  