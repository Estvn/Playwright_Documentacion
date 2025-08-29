
- Son aquellas acciones que hacemos al momento de automatizar algo, clicks, dobles clicks, llenar un input, etc

- https://testertestarudo.com/sandbox-para-pruebas-automatizadas/

Puede realizar acciones con Keyboard y mouse:

```
test('Test Actions', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");

  await page.fill("//input[@id='name']", "Manuel");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Hola que tal");
  await page.mouse.wheel(0, 1000);
  await page.pause();

  await page.fill("//input[@id='email']", "test@test.com");
  await page.fill("//input[@id='ageSlider']", "23");
  await page.dblclick("//input[@value='Registrarse' and @type='submit']")
  await page.pause();
})
```

```
npx playwright test --headed --workers 4 
```