
# Práctica General

Comando para iniciar proyecto de playwright:

```
npm init playwright@latest
```

Sandbox usando para el test de este archivo:

- https://blazedemo.com/ 

# Uso de Codegen

- **El comando `codegen` sirve para grabar la interacción que hacemos con la página que queremos testear.**
- Graba las interacciones, y luego estas interacciones las usamos para testear.

Comando codegen para grabar los pasos de las interacciones con la página:

```
npx playwright codegen {URL}
```

```
npx playwright codegen https://blazedemo.com/
```

> [!NOTE] codegen
> Al usar el comando codegen, se graba todas las interacciones que hacemos con una página para luego utilizar las interacciones en un test.

**Comando para iniciar el test viendo UIs:**

```
npx playwright test --ui
```

# Refactorizando Código Generado por codegen

- El código generado por el comando `codegen` es estático y no usa xPaths.
- Tiene que refactorizarlo usando xPaths para que sea mas resiliente en el tiempo y para los cambios de las páginas que testea.

Código funcional refactoeizado:

```
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://blazedemo.com/');

    await page.locator('select[name="fromPort"]').selectOption('São Paolo');
    await page.locator('select[name="toPort"]').selectOption('Buenos Aires');

    await page.getByRole('button', { name: 'Find Flights' }).click();  
    await page.locator("//tr[1]/td[1]/input").click();

    await page.locator("//input[@id='inputName']").click();
    await page.locator("//input[@id='inputName']").fill('Estiven ');

    await page.locator("//input[@id='address']").click();
    await page.locator("//input[@id='address']").fill('123 tegucigalpa');

    await page.locator("//input[@id='city']").click();
    await page.locator("//input[@id='city']").fill('tegucigalpa');

    await page.locator("//input[@id='state']").click();
    await page.locator("//input[@id='state']").fill('nose');

    await page.locator("//input[@id='zipCode']").click();
    await page.locator("//input[@id='zipCode']").fill('12345');

    await page.locator("//select[@id='cardType']").selectOption("American Express");  

    await page.locator("//input[@id='creditCardMonth']").click();
    await page.locator("//input[@id='creditCardMonth']").fill('08');

    await page.locator("//input[@id='creditCardYear']").click();
    await page.locator("//input[@id='creditCardYear']").fill('2025');

    await page.locator("//input[@id='nameOnCard']").click();
    await page.locator("//input[@id='nameOnCard']").fill('Estiven Mejia');

    await page.locator("//input[@id='rememberMe']").click();
    await page.locator("//input[@value='Purchase Flight' and @type='submit']").click();

    await expect(page.locator("//h1[contains(text(), 'Thank you for your purchase')]")).toBeVisible();
});
```

# Page Objects

- Podemos aplicar Page Objects para abstraer lo que vendría siendo todas las funciones que tengamos directamente enlazados con Playwright.

- Lo más importante es poder reutilizar funciones y si vamos a cambiar algo, hacerlo por medio de los archivos **.ts** o **.js** para no tener necesidad de modificar los test, sino los archivos con las funciones compartidas.

- El uso de archivos que almacenan funciones reutilizables en Playwright hacen el código más escalable.

Ejemplo de funciones reutilizables para tests de Playwright

```
import {Page, expect} from '@playwright/test'

export class BasePage {

    constructor (protected page: Page){}

    async loadWeb(url: string){
        await this.page.goto(url);
    }

    async clickOn(selector: string){
        await this.page.click(selector);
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
```

# Usando POO para Refactorizar y Simplificar Tests

- Se han almacenado los pasos de los Test en funciones dentro de clases, y los elementos del DOM en arreglos para organizar los elementos utilizados en los test, y que sean mas resilientes a los cambios de la página.

Resultado final del código de tests:

```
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
```

# Resumen

- Obtener código automático de test usando `codegen` e interactuando con la página en las secciones que queremos testear
- Refactorizar código usando sintaxis de xPaths.
- Almacenar rutas de elementos con xPath en arreglos
- Almacenar de tests en funciones dentro de arreglos
- Usar POO para abstraer los pasos y uso de herencia.









































