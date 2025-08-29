
- Playwright es como un asistente digital que realiza tareas de manera automática.
- Las tareas automatizadas garantizan la calidad de nuestro producto.

- La automatización es la clave en el campo de la tecnología en los equipos de desarrollo y pruebas de software.

- Playwright es versátil, funciona en varios navegadores, lenguajes de programación y SOs.

# Comandos Iniciales de Playwright

**Comando para instalar playwright**:

```
npm init playwright@latest
```

- En lugar de `npm init -y` use el comando anterior

![[Pasted image 20250827094848.png]]

> [!NOTE]
> Los archivos de test, Playwright por defecto crea archivos con extensión `.spec.ts`

**Comando para ejecutar tests de Playwright:**

```
npx playwright test
```

**Comando para ver reportes de la última ejecución de tests:**

```
npx playwright show-report
```

# Características de Playwright

- Playwright trabaja de manera predeterminada, en headless para ahorrar recursos
- **No vamos a ver lo que está pasando a nivel visual, pero podremos saber en tiempo real si los test pasan o no pasan.**

- En el archivo `playwright.config.ts` va a poder ver los navegadores en los que playwright hace los tests

- En los test por default, aparecen dos, pero en la terminal se indica que han pasado 6 test.
- Esto ocurre porque playwright por defecto testea en 3 navegadores, y hace las 2 teste default en los 3 navegadores.
 
> [!NOTE]
> En Playwright se puede configurar test en navegadores y dispositivos móviles.

![[Pasted image 20250827115529.png]]

![[Pasted image 20250827115812.png]]

- Los test Flaky son aquellos test no tan robustos, que pueden fallar o dar falsos resultados, o el elemento tiene latencia.
- **Los test que no son robustos, playwright nos da la opción de añadirlos como Tests Flaky**

- Si un Test se encuentra aún en desarrollo, podemos añadirlo en la sección de Skipped para no testearlo.















