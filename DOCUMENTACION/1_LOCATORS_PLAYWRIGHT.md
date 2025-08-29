
¿Cuáles son los esos elementos web que nos encontramos al entrar en una página web?

- Pueden ser inputs en formularios.
- checkbox en formularios

¿Qué estrategias podemos abordar del lado de Playwright para realizar cada una de las acciones necesarias en una página?

- Es importante localizar elementos en la página para hacer tests de calidad.
- https://playwright.dev/docs/locators

# Locators

- Son funciones que se usan para localizar elementos.
- Los elementos interactuables en las páginas tienen funcionalidades distintas.

> [!IMPORTANT] SandBox para Tests
> Página para prácticar tests con Playwright:
> - https://opencart.abstracta.us/

> [!WARNING] Como Funcionan los Locators
> - **Los locators de Playwright toman los elementos en base a sus atributos.**
> - Por ejemplo, de un input se puede tomar su información del name, placeholder, class, etc., en caso de que esos valores sean únicos.

# Código Simple de Testing

En este ejemplo se dirige a una página y escribe una palabra en el placeholder

```
import { test, expect } from '@playwright/test';

test('Test input segunda clase', async ({ page }) => {

  // Se dirige a la página
  await page.goto('https://opencart.abstracta.us/');

  // Busca un placeholder y escribe una palabra en el
  await page.getByPlaceholder("Search").fill("iPhone");

  // Pausa el Test
  await page.pause();
});
```

**Comando para lanzar Test de forma visual:**

```
npx playwright test --headed
```

### Ejemplo haciendo click en un elemento de la página

```
test('Test click MacBook', async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    ignoreHTTPSErrors: true
  });

  const page = await context.newPage();
  await page.goto('https://opencart.abstracta.us/');
  await page.getByText("MacBook").click();
  await page.pause();
});
```

# Resumen

- En un entorno profesional, cada estrategia tiene un nivel de escalabilidad.
- Verá que muchas veces las cosas cambian en la página web.

- Pueden cambiar aspectos visuales o aspectos de texto, y por eso es mejor buscar mejores estrategias para que a lo largo del tiempo esos Locators se mantengan funcionales y no tengan que cambiar constantemente.

- xPath and CSS Selector










