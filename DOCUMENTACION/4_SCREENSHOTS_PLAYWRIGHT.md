
- A veces necesitamos tomar capturas de ciertos errores o ciertos eventos que pasan al momento de ejecutar nuestra automatización del proceso en la web.

- Se pueden hacer Screenshots desde el flujo de testing.

El código de Screenshot se escribe justo después de la acción que queremos capturar:

```
await test.step('the user click the get started link', async () => {
  await page.getByRole('link', {name: 'Get started'}).click();
  await page.screenshot({path: "./captures/" + Date.now() + "screenshot.jpg"})
});
```

