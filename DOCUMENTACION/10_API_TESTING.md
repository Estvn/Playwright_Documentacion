
# API Testing

- Desde Playwright se pueden hacer test a APIs REST.

API Gratuita para realizar pruebas

- https://jsonplaceholder.typicode.com/todos

- Playwright solo hace pruebas de APIs en el Browser Chrome, debe desactivar los demás.
- Necesita solo tener habilitado un navegador para testear APIs.

> [!IMPORTANT]
> - Para poder hacer testing a APIs con Playwright tiene que agregar algunos datos en el archivo de configuración de Playwright
> - Debe agregar la URL de la API y los Headers de la petición.

**Código con la URL de la API y los Headers para la configuración:**

```
  use: {

    baseURL: 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {

      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:142.0) Gecko/20100101 Firefox/142.0',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'es-ES,es;q=0.8,en-US;q=0.5,en;q=0.3',
      'Accept-Encoding': 'gzip, deflate, br, zstd',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1',
      'Sec-Fetch-Dest': 'document',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-User': '?1',
      'Priority': 'u=0, i',
      'Pragma': 'no-cache',

      // 🔑 IMPORTANTE: usualmente no se pone la cookie aquí a menos que la API realmente lo requiera

      'Cookie': '_ga_E3C3GCQVBN=GS2.1.s1756444767$o1$g0$t1756444987$j60$l0$h0; _ga=GA1.1.1047141907.1756444768'

    },

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

    trace: 'on-first-retry',
  },
```

- En este código se define la URL de la API y los Headers de petición
- Tiene que agregar ese código en las configuraciones de ``playwright.config.ts`
- **Definiendo la URL en este archivo, ya no es necesario hacer definiciones en los archivos de testing.**

# Cambios en los archivos de Test

+ Para tests End-to-End/UI se usa el elemento **page**
+ Para tests a APIs REST se usa el elemento **request**

Ejemplo de Testeo a una API con Playwright:

```
import { test, expect } from '@playwright/test';

test('has title', async ({ request }) => {
  const response = await request.get("/todos/1");

  await expect(response.status()).toBe(200);
  await expect(response.ok()).toBeDefined();
});
```

- Si hay un test que no pasó, se abrirá automáticamente un reporte en el navegador indicando que causó el fallo de test.

# Test GET

```
import { test, expect } from '@playwright/test';

test('has title', async ({ request }) => {

  const response = await request.get("/todos/1");
  
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  
  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});
```

# Test POST

```
test('POST Request Example', async ({ request }) => {

  const response = await request.post(
    "/posts",
    {data:{
      "userId":1,
      "id":1,
      "title": "Haciendo POST xd",
      "body": "no se xd"
    }}
  );

  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())

  await expect(response.status()).toEqual(201);
  await expect(response.status()).toBe(201);
  await expect(response.status()).toStrictEqual(201);
  await expect(response.ok()).toBeDefined();
});
```

# Test PUT

```

test('PUT Request Example', async ({ request }) => {

  const response = await request.put(
    "/posts/1",
    {data:{
      "userId":1,
      "id":1,
      "title": "Actualizando con PUT xd",
      "body": "no se xd"
    }}
  );

  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())
  
  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});
```

# Test DELETE

```
test('DELETE Request Example', async ({ request }) => {

  const response = await request.delete("/posts/1");
  
  console.log(response.headers())
  console.log(response.status())
  console.log(response.url())
  console.log(response.statusText())

  await expect(response.status()).toEqual(200);
  await expect(response.status()).toBe(200);
  await expect(response.status()).toStrictEqual(200);
  await expect(response.ok()).toBeDefined();
});
```
































