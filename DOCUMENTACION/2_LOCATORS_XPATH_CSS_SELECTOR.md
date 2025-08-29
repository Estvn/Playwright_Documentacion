
- XPath y CSS Selector son localizadores mucho más útiles al momento de automatizar nuestras pruebas.
- Estos serán los Locators que nos ayudarán a mantener el código integro, robusto y más resiliente con el tiempo.

- Si los tests de Playwright están hechos de forma muy estática, cuando la página que se testea cambie, los tests van a fallar.

> [!NOTE] SandBox para la práctica de este documento
> https://testertestarudo.com/sandbox-para-pruebas-automatizadas/

- Los Testings de UI se hacen desde los elementos principales de la página hasta los últimos.

- El HTML tiene su Head y su Body. 
- Normalmente, en el Body se encontrará todos los elementos que necesitamos localizar.

- **Un Tester Automator tiene que buscar las estrategias para que el código no sufra tantas modificaciones a la larga.**

# Helpers de Navegadores

- Es una herramienta de los navegadores que ofrece Chrome/Firefox DevTools

Sintaxis de helper ubicado en la raíz de DOM:

```
$x("/")
```

- Estos helpers sirven para navegar entre los nodos del DOM
- **Esta sintaxis es exclusiva de la consola del navegador**, no va a funcionar si se agrega en código normal de JS

> [!NOTE]
> Con los helpers de la consola no es necesario copiar rutas absolutas o estáticas, porque nos sirven para navegar entre los nodos del DOM, y hacer los tests más dinámicos y adaptados a los cambios de la página.

---------------

- HEAD es donde se guarda la metadata, los estilos, título del sitio, etc
- BODY es donde se almacenan los elementos que necesitamos tomar para los tests.

# xPath

- Cuando inspecciona un nodo del DOM e intente copiarlo aparecerá la opción de copia como xPath

Así luce la xPath:

```
/html/body/main/article/div/h1
```

Usando el helper de la consola, la ruta se reduce a esto:

```
$x("//h1")
```

- La primera barra expresa el DOM raíz
- La segunda barra expresa hacia donde nos queremos dirigir, por eso se deja también el h1

- **Si no hubiera ningún h1 en la ruta escrita, se lanza un error.**
- **Si hay más de un h1, se devuelve un arreglo de h1's**
- **En este caso se regresó un arreglo con un solo h1**

Arreglo devuelve un solo h1 (la página tiene solo un h1):

![[Pasted image 20250827135757.png]]

Se devuelve un arreglo con 7 input (dentro del DOM hay 7 input):

![[Pasted image 20250827135949.png]]

- Puede seguir así buscando elementos en el DOM por el nombre de su etiqueta, y se devolverá un arreglo con n cantidad de elementos en caso de que los haya.

> [!NOTE]
> El uso de helpers de consola con xPath es la expresión más utilizada por los automatizadores.

**En un ámbito profesional no solamente necesitaría el nombre del elemento, también su apellido**

# Helpers con xPath Buscando por Atributo ID 

Esta es la sintaxis para buscar un elemento dentro del DOM por su nombre de etiqueta y atributo ID:

```
$x("//input[@id='name']")
```

![[Pasted image 20250827141055.png]]

La sintaxis para buscar un elemento por clase, es lo mismo que búsqueda por id:

```
$x("//div[@class='content-sandbox']")
```

# CSS Selector

En los CSS Selector podemos buscar solamente por ID y por CLASS.

En los helpers de la consola de navegador podemos buscar un elemento por dos o más atributos con la siguiente sintaxis:

```
$x("//input[@id='name' and @name='name']")
```

- Puede usar and u or para la búsqueda por más de un atributo.

```
$x("//input[@id='name' or @name='name' or @type='text']")
```

Puede hacer búsquedas agregando `*` en lugar de nombre de etiqueta, porque el aterisco es el elemento universal en el DOM, representa cualquier elemento:

```
$x("//*[@id='name' or @name='name' or @type='text']")
```

- En este caso devolverá un input, porque era el único elemento con esos valores y atributos en el DOM

> [!WARNING] Problema de la expresión universal `*`
 Esta expresión del asterisco puede hacer que los tests se vuelvan Flasky si algunos elementos tienen los mismos atributos y valores

**Otra sintaxis para buscar un elemento por atributo text**

Busca dentro del text una porción de String que coincida con la indicada:

```
$x("//h1[contains(text(), 'Sandbox para Pruebas Automat')]")
```

Busca dentro de un text exactamente el String indicado:

```
$x("//h1[text()='Sandbox para Pruebas Automatizadas']")
```

> [!DANGER]
> Tenga cuidado cuando usar la expresión global, puede haber muchos elementos con las características que busca, y esto hace a los test Flasky.























