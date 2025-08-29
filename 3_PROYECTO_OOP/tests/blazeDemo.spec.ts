import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { BookingsPage } from '../pages/BookingPage';

test('test', async ({ page }) => {

    const URL: string = 'https://blazedemo.com/';
    const bookings: BookingsPage = new BookingsPage(page);
    const base: BasePage = new BasePage(page);

    await base.loadWeb(URL);
    await bookings.selectDestinies();
    await bookings.fillPersonalInformation();
    await bookings.verifyPurchasedFlight();
});