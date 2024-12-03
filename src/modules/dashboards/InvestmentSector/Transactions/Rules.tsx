import shareholder from "./shareholder";


export const Rules= {
    shareholder:[{required: true, message: 'Please select or input a shareholder!'}],
    purchaseDateAD:[{required: true, message: 'Please enter a purchase date'}],
    sellDateAD:[{required: true, message: 'Please enter a sell date'}],
    receivedDate:[{required: true, message: 'Please enter a received date'}],
    sellDateBS:[{required: true, message: 'Please enter a sell date'}],
    date:[{required: true, message: 'Please enter a date'}],
    purchaseDateBS:[{required: true, message: 'Please enter a purchase date'}],
    company:[{required: true, message: 'Please enter a company name'}],
    quantity:[{required: true, message: 'Please enter a quantity'}],
    rate:[{required: true, message: 'Please enter a rate'}],
    dpCharge:[{required: true, message: 'Please enter a DP Charge'}],
    costPerShare:[{required: true, message: 'Please enter a cost per share'}],
    totalAmount:[{required: true, message: 'Please enter a total amount'}],
    cashDividend:[{required: true, message: 'Please enter a cash which is greater than  0'}],
    bonusShareQuantity:[{required: true, message: 'Please enter a bonus share quantity'}],
    mutualFund:[{required: true, message: 'Please enter a mutual fund'}],
    action:[{required: true, message: 'Please enter an action'}],
    shareQuantity:[{required: true, message: 'Please enter a share quantity'}],

}
