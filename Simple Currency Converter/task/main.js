const input = require('sync-input');
console.log("Welcome to Currency Converter!");
const exchangeRate = {
    USD: 1.0,
    JPY: 113.5,
    EUR: 0.89,
    RUB: 74.36,
    GBP: 0.75,
}
let isRunning = true;

printExchangeRate(exchangeRate);

while (isRunning) {
    console.log("What do you want to do?");
    let mainAnswer = Number(input("1-Convert currencies 2-Exit program\n"));
    switch (mainAnswer) {
        case 1:
            convertCurrency()
            break;
        case 2:
            console.log("Have a nice day!");
            isRunning = false;
            break;
        default:
            console.log("Unknown input");
            break;
    }
}

function convertCurrency() {
    console.log("What do you want to convert?");
    let fromCurrency = input("From: ").toUpperCase();
    if (!(fromCurrency in exchangeRate)) {
        console.log("Unknown currency");
        return;
    }
    let toCurrency = input("To: ").toUpperCase();
    if (!(toCurrency in exchangeRate)) {
        console.log("Unknown currency");
        return;
    }
    let amount = Number(input("Amount: "));
    if (isNaN(amount)) {
        console.log("The amount has to be a number");
        return;
    } else if (amount < 1) {
        console.log("The amount cannot be less than 1");
        return;
    }
    let convertedAmount = exchangeRate[toCurrency];
    let fromCurrencyAmount = exchangeRate[fromCurrency];
    let result = (amount / fromCurrencyAmount * convertedAmount).toFixed(4);
    console.log(`Result: ${amount} ${fromCurrency} equals ${result} ${toCurrency}`);
}

function printExchangeRate(exchangeRate) {
    Object.entries(exchangeRate).forEach(([key, value]) => {
        console.log(`1 USD equals ${value} ${key}`)
    })
}