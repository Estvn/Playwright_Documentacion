
- Los tests hechos anteriormente pasaban satisfactoriamente al terminar
- **Ahora crearemos exceptions para validar si los resultados son los esperados.**

- https://testertestarudo.com/sandbox-para-pruebas-automatizadas/

Este Test espera que en la página haya un mensaje de confirmación:

```
test('Test Verify Form Sended', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");

  await page.fill("//input[@id='name']", "Manuel");  
  await page.fill("//input[@id='email']", "test@test.com");
  await page.fill("//input[@id='ageSlider']", "23");
  await page.dblclick("//input[@value='Registrarse' and @type='submit']");

  //await expect(page.locator("//*[text()='Form submitted!']")).toBeVisible();
  await expect(page.locator("//*[contains(text(), 'Form submitted')]")).toBeVisible();
});
```

Test que valida el contenido existente de la página:

```
  

test('Test Copy', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");

  await expect(page.locator("//h1[contains(text(), 'Sandbox para Pruebas Automatizadas')]")).toBeVisible();

  await expect(page.locator("//*[contains(text(), 'Formulario de registro')]")).toBeVisible();

  await expect(page.locator("//*[contains(text(), 'El testing es una parte crucial del desarrollo de software')]")).toBeVisible();

  await expect(page.locator("//p[contains(text(), 'Form submitted!')]")).toBeHidden();

})
```

Test que valida si un select tiene los valores esperados despues de elegir una opción:

```
test('Test Select', async ({page}) => {

  await page.goto("https://testertestarudo.com/sandbox-para-pruebas-automatizadas/");

  await page.locator("//*[@id='developerRoles']").selectOption("Fullstack Developer");

  await expect(page.locator("//option[text()='Backend Developer']")).toBeHidden();
  await expect(page.locator("//option[text()='Frontend Developer']")).toBeHidden();
  await page.pause();
});
```