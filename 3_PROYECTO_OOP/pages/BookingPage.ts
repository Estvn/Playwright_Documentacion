import { BasePage } from "./BasePage";
import { BookingsLocators } from "./locators/bookings";
import {Page, Locator} from '@playwright/test';

export class BookingsPage extends BasePage {

    constructor(
        page: Page,
        /*
        private readonly fromPort: Locator = page.locator(BookingsLocators.fromPort),
        private readonly toPort: Locator = page.locator(BookingsLocators.toPort),
        private readonly submitButtom : Locator = page.locator(BookingsLocators.submitButton),
        private readonly inputName : Locator = page.locator(BookingsLocators.inputName),
        private readonly address : Locator = page.locator(BookingsLocators.address),
        private readonly city : Locator = page.locator(BookingsLocators.city),
        private readonly state : Locator = page.locator(BookingsLocators.state),
        private readonly zipCode : Locator = page.locator(BookingsLocators.zipCode),
        private readonly cardType : Locator = page.locator(BookingsLocators.cardType),
        private readonly creditCardMonth : Locator = page.locator(BookingsLocators.creditCardMonth),
        private readonly creditCardYear : Locator = page.locator(BookingsLocators.creditCardYear),
        private readonly nameOnCard : Locator = page.locator(BookingsLocators.nameOnCard),
        private readonly rememberMeCheckbox : Locator = page.locator(BookingsLocators.rememberMeCheckbox),
        private readonly purchaseFlightButtom : Locator = page.locator(BookingsLocators.purchaseFlightButtom),
        private readonly purchasedFlightText : Locator = page.locator(BookingsLocators.purchasedFlightText),
        */
    ){
        super(page);
    }

    async selectDestinies(){
        await this.selectOption(BookingsLocators.fromPort, "Paris");
        await this.selectOption(BookingsLocators.toPort, "Buenos Aires");
        await this.clickOn(BookingsLocators.findFlights);
        await this.clickOn(BookingsLocators.submitButton);
    }

    async fillPersonalInformation(){
        await this.fillField(BookingsLocators.inputName, "Estiven");
        await this.fillField(BookingsLocators.address ,"123 Tegucigalpa");
        await this.fillField(BookingsLocators.city ,"Tegucigalpa");
        await this.fillField(BookingsLocators.state ,"state");
        await this.fillField(BookingsLocators.zipCode ,"12345");
        await this.selectOption(BookingsLocators.cardType ,"American Express");
        await this.fillField(BookingsLocators.creditCardMonth ,"08");
        await this.fillField(BookingsLocators.creditCardYear ,"2030");
        await this.fillField(BookingsLocators.nameOnCard ,"Estiven Mejia");
        await this.clickOn(BookingsLocators.rememberMeCheckbox);
        await this.clickOn(BookingsLocators.purchaseFlightButtom);
    }

    async verifyPurchasedFlight(){
        await this.expectVisiblee(BookingsLocators.purchasedFlightText)
    }
}



