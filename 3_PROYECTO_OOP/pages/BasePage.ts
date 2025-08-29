import {Page, expect} from '@playwright/test'

export class BasePage {

    constructor (protected readonly page: Page){}

    async loadWeb(url: string){
        await this.page.goto(url);
    }

    async clickOn(selector: string){
        await this.page.locator(selector).click();
    }

    async fillField(selector: string, value: string){
        await this.page.locator(selector).fill(value);
    }

    async selectOption(selector: string, value: string){
        await this.page.locator(selector).selectOption(value);
    }
    
    async expectVisiblee(selector: string){
        await expect(this.page.locator(selector)).toBeVisible();
    }

}