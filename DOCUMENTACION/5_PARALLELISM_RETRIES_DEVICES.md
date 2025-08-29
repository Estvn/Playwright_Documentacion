
# Parallelism

- Con paralelismo nos referimos a la cantidad de workers utilizados por test
- Los workers se dividen la cantidad de test que se deben realizar.

- Si su test debe realizarse en 3 navegadores, normalmente se habilitarán 3 workers (si su máquina lo permite).
- Cada worker representa un core de su procesador.

```
npx playwright test --workers 1
```

- **Entre menos workers agregue, más tiempo tardará el test porque los tests se hacen secuencialmente.** Debe terminar uno para continuar otro.

- Si agrega varios workers, estos se ejecutan de forma paralela. La prueba tarda menos tiempo, pero se usa más procesamiento de computo.

- **Imagine que tiene 500 pruebas.** El mejor caso para este testing es paralelizar lo más que se pueda.

![[Pasted image 20250827174951.png]]

> [!NOTE]
> - Más workers es menos tiempo y más procesamiento de computo
> - Menos workers es más tiempo y menos procesamiento de computo

# Retries

- Al ejecutar los test, se puede indicar la cantidad de intentos que se harán en caso de falla 

Comando agregando la cantidad de re-intentos:

```
npx playwright test --retries 3
```

# Devices

- En el archivo **playwright.config.ts** se encuentran comentados por defecto algunos dispositivos que pueden testearse.
- Puede añadir la cantidad de dispositivos o navegadores que quiera, o quitar y dejar los que desee.





