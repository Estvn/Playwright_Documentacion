
- Son los pasos que se van haciendo secuencialmente en un Script de automatización.

Con el uso de los steps, los reportes salen más detallados:

```
test('Go to Playwright page', async ({page}) => {

  await test.step('User go to URL', async () => {
    await page.goto('https://playwright.dev/');
  });

  await test.step('Then the user can see the page', async () => {
    await expect(page).toHaveTitle(/Playwright/)
  })
});
```

# Agrupando los Test en describe

```
test.describe("Test suite", async () => {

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
    });

    await test.step('Then the user expects page to have a heading with the name of install', async () => {

      await expect(page.getByRole('heading', {name: 'Installation'})).toBeVisible();

    });
  });
});
```