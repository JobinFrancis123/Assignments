//Create common function and then based on below details, print whether user is eligible to get the loan or not
let customerName: string = "John Doe";
let creditScore: number = 750;
let income: number = 55000.0;
let isEmployed: boolean = true;
let debtToIncomeRatio: number = 35.0;
function checkLoanEligibility() {
    c
}
if (creditScore > 750) {
    console.log(`${customerName} is eligible to get the loan`);
}

else if(creditScore >= 650 && creditScore <= 750) {
    if (income >= 50000 && isEmployed == true) {
        if (debtToIncomeRatio < 40) {
            console.log(`${customerName} is eligible to get the loan`);
        }
        else{
            console.log(`${customerName} is not eligible to get the loan`);
        }
    }

    else{
        console.log(`${customerName} is not eligible to get the loan`);
    }
}

else{
    console.log(`${customerName} is not eligible to get the loan`);
}