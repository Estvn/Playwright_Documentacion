export const BookingsLocators = {
    fromPort: 'select[name="fromPort"]',
    toPort: 'select[name="toPort"]',
    findFlights: "//input[@value='Find Flights']",
    submitButton: "//tr[1]/td[1]/input",
    inputName: "//input[@id='inputName']",
    address: "//input[@id='address']",
    city: "//input[@id='city']",
    state: "//input[@id='state']",
    zipCode: "//input[@id='zipCode']",
    cardType: "//select[@id='cardType']",
    creditCardMonth: "//input[@id='creditCardMonth']",
    creditCardYear: "//input[@id='creditCardYear']",
    nameOnCard: "//input[@id='nameOnCard']",
    rememberMeCheckbox: "//input[@id='rememberMe']",
    purchaseFlightButtom: "//input[@value='Purchase Flight' and @type='submit']",
    purchasedFlightText:"//h1[contains(text(), 'Thank you for your purchase')]"
}
