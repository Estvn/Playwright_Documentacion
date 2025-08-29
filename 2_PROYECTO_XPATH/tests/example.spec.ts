import { test, expect } from '@playwright/test';

test('Test Write in Form', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");
  // Usando una declaración xPath y llenando un input
  await page.fill("//input[@id='name']", "Manuel");
  await page.keyboard.press("Enter");
  await page.keyboard.insertText("Hola que tal");
  await page.mouse.wheel(0, 1000);
  //await page.pause();
});


test('Test Verify Form Sended', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");
  await page.fill("//input[@id='name']", "Manuel");  
  await page.fill("//input[@id='email']", "test@test.com");
  await page.fill("//input[@id='ageSlider']", "23");
  await page.dblclick("//input[@value='Registrarse' and @type='submit']");
  //await expect(page.locator("//*[text()='Form submitted!']")).toBeVisible();
  await expect(page.locator("//*[contains(text(), 'Form submitted')]")).toBeVisible();
})


test('Test Copy', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");
  await expect(page.locator("//h1[contains(text(), 'Sandbox para Pruebas Automatizadas')]")).toBeVisible();
  await expect(page.locator("//*[contains(text(), 'Formulario de registro')]")).toBeVisible();
  await expect(page.locator("//*[contains(text(), 'El testing es una parte crucial del desarrollo de software')]")).toBeVisible();
  await expect(page.locator("//p[contains(text(), 'Form submitted!')]")).toBeHidden();
})


test('Test Select', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");
  await page.locator("//*[@id='developerRoles']").selectOption("Fullstack Developer");
  await expect(page.locator("//option[text()='Backend Developer']")).toBeHidden();
  await expect(page.locator("//option[text()='Frontend Developer']")).toBeHidden();
  await page.pause();
});

/*
test('Click alert', async ({page}) => {
    await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");
    await page.locator("//button[@id='alertButton']").click();
    await expect(page.locator("//*[contains(text)]"))
})
    */