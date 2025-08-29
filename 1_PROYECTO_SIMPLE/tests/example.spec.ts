import { test, chromium, expect } from '@playwright/test';

test.describe("Test Playwright site", async () => {

  test('Go to Playwright page', async ({page}) => {

    await test.step('User go to URL', async () => {
      await page.goto('https://playwright.dev/');
    });

    await test.step('Then the user can see the page', async () => {
      await expect(page).toHaveTitle(/Playwright/)
    });
  });

  test('Get started link', async ({page}) => {

    await test.step('User go to URL', async () => {
      await page.goto('https://playwright.dev/');
    });

    await test.step('the user click the get started link', async () => {
      await page.getByRole('link', {name: 'Get started'}).click();
      await page.screenshot({path: "./captures/" + Date.now() + "screenshot.jpg"})
    });

    await test.step('Then the user expects page to have a heading with the name of install', async () => {
      await expect(page.getByRole('heading', {name: 'Installation'})).toBeVisible();
    });
  });
});

/*
test.describe("Test Store site", async () => {

  test('Test input iPhone', async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
      ignoreHTTPSErrors: true
    });
    const page = await context.newPage();

    await test.step("Go to the store page", async () => {
      await page.goto('https://opencart.abstracta.us/');
    });

    await test.step("Write iPhone in the input", async () => {
      await page.getByPlaceholder("Search").fill("iPhone");
    });

    await test.step("Pause the test", async () => {
      await page.pause();
    });
  });

  // Test donde clickea un elemento del DOM
  test('Test click MacBook', async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
      ignoreHTTPSErrors: true
    });
    const page = await context.newPage();

    await test.step("Go to the store page", async () => {
      await page.goto('https://opencart.abstracta.us/');
    });

    await test.step("Do a click in Mavbook", async () => {
      await page.getByText("MacBook").click();
    });

    await test.step("Pause the test", async () => {
      await page.pause();
    });
  });
});
*/




