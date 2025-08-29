
- Poder encontrar un error dentro de nuestras pruebas.
- Con playwright podemos tener los resultados de investigación sobre los fallos del test.

**Con este comando se abrirá un Dashboard de Playwright y podemos ver como se ejecuta en tiempo real y paso por paso el Script:**

```
npx playwright test --ui
```

> [!NOTE] Utilidad de --ui
> Este comando sirve para debugear de forma más detallada viendo un Dashboard
> 

- Si ya sabemos donde se está rompiendo el código, podemos agregar un `pause` para ver que está causando la falla.

