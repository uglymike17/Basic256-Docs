---
title: "Módulos"
sidebar_label: "Módulos"
---

## Módulos

Un **módulo** es un archivo de código normal de BASIC-256 (`.kbs`) con funciones y subrutinas que incorporas a un programa con la instrucción [Include](./include.md). En lugar de copiar las mismas rutinas auxiliares en cada programa, las guardas en un archivo y lo incluyes:

    include "math.kbs"

El `include` ocurre **al compilar**: cuando pulsas Ejecutar, el texto del módulo se inserta en tu programa antes de que se ejecute, exactamente como si lo hubieras escrito tú. Todo lo que define el módulo (funciones, subrutinas y las variables que asigne) queda disponible para el resto del programa.

### Dónde se buscan los módulos

Cuando escribes `include "math.kbs"`, BASIC-256 busca el archivo en tres lugares, por este orden:

1. La ruta tal como está escrita (relativa al programa, o una ruta absoluta).
2. Junto al programa BASIC-256 (la carpeta del ejecutable).
3. La carpeta **Modules** que viene con BASIC-256.

Gracias al tercer paso, los módulos que vienen con BASIC-256 —`math.kbs`, `turtle.kbs` y `toolkit.kbs`— pueden incluirse solo por su nombre desde cualquier programa, esté donde esté guardado. Tus propios módulos pueden ir en esa carpeta, o quedarse junto a tu programa e incluirse con una ruta relativa.

Una instrucción `include` debe estar sola en su línea, y los programas pueden anidar includes hasta diez niveles de profundidad.

### Por qué cada nombre lleva un prefijo {#why-every-name-has-a-prefix}

Cada función y subrutina de un módulo incluido con BASIC-256 empieza con dos letras y un guion bajo que indican de qué módulo viene:

| Prefijo | Módulo | Ejemplo |
|--------|--------|---------|
| `ma_` | `math.kbs` | `ma_clamp(x, 0, 255)` |
| `tu_` | `turtle.kbs` | `call tu_forward(100)` |
| `tk_` | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

El motivo es que un módulo incluido no tiene un espacio de nombres propio. Su texto se pega en tu programa, así que sus rutinas y las tuyas viven todas en **una sola lista de nombres compartida**, y en BASIC-256 esa lista contiene también tus variables, ya que una función y una variable no pueden llamarse igual. Sin prefijo, cada rutina que añade un módulo te quita un nombre:

- un programa que incluyera un módulo con una función `max` no podría escribir su propia `max`, ni usar `max` como variable;
- dos módulos que quisieran los dos una rutina `help` o `reset` nunca podrían incluirse en el mismo programa;
- cada módulo nuevo que viniera con BASIC-256 podría romper programas que ya usaban uno de sus nombres.

Un prefijo resuelve las tres cosas a la vez. Nombres como `ma_max` o `tu_reset` difícilmente aparecerán por casualidad en un programa, los módulos no pueden chocar entre sí, y pueden añadirse módulos nuevos más adelante —cada uno con sus dos letras— sin tocar los nombres de los antiguos. Además hace que un programa sea más fácil de leer: `ma_lerp` te dice de un vistazo que la rutina no forma parte del lenguaje, y de qué `include` viene.

Si escribes tus propios módulos, sigue la misma regla: elige un prefijo corto que no use ningún módulo incluido y ponlo delante de cada rutina y de cada variable global que defina el módulo.

### Preguntar a un módulo qué contiene

Cada módulo incluido tiene una rutina de ayuda que muestra su contenido en la [ventana de texto](./textoutputwindow.md):

    include "math.kbs"
    call ma_help()

| Módulo | Rutina de ayuda |
|--------|--------------|
| `math.kbs` | `call ma_help()` |
| `turtle.kbs` | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### El módulo math

`math.kbs` añade funciones matemáticas habituales que se apoyan en las del propio lenguaje ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) y demás). Al incluirlo, todas sus funciones quedan disponibles:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- longitud de la hipotenusa
    print ma_clamp(15, 0, 10)       # 10  -- limitar a un intervalo
    print ma_randint(1, 6)          # una tirada de dado al azar, de 1 a 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- pasar de la escala 0..10 a 0..100

**Funciones para arrays**

| Función | Para qué sirve |
|-----------------------------|-----------------------------------------------|
| `ma_sumarr(a)` | suma de todos los elementos del array *a* |
| `ma_avgarr(a)` | media aritmética del array *a* |
| `ma_minarr(a)` | el elemento más pequeño del array *a* |
| `ma_maxarr(a)` | el elemento más grande del array *a* |

**Funciones para valores sueltos**

| Función | Para qué sirve |
|-----------------------------|-----------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | el menor / el mayor de dos valores |
| `ma_hypot(a, b)` | longitud de la hipotenusa, `sqrt(a*a + b*b)` |
| `ma_dist(x1, y1, x2, y2)` | distancia entre los puntos (*x1*, *y1*) y (*x2*, *y2*) |
| `ma_clamp(x, lo, hi)` | *x* limitado al intervalo *lo* .. *hi* |
| `ma_wrap(x, lo, hi)` | *x* llevado de forma cíclica a *lo* <= *x* < *hi*, por ejemplo `ma_wrap(angle, 0, 2 * pi)` |
| `ma_lerp(a, b, t)` | interpolación lineal: *a* con *t* = 0, *b* con *t* = 1 |
| `ma_map(x, a1, a2, b1, b2)` | *x* pasado de la escala *a1* .. *a2* a *b1* .. *b2* |
| `ma_sign(x)` | -1, 0 o 1 según *x* sea negativo, cero o positivo |
| `ma_fmod(a, b)` | resto en coma flotante de *a* / *b*; conserva la fracción y tiene el signo de *a* |
| `ma_cbrt(x)` | raíz cúbica, definida también para *x* negativo |
| `ma_atan2(y, x)` | ángulo del punto (*x*, *y*) en radianes, desde justo por encima de -pi hasta pi; fíjate en el orden (*y*, *x*) |

**Números aleatorios**

| Función | Para qué sirve |
|-----------------------------|-----------------------------------------------|
| `ma_randint(lo, hi)` | entero aleatorio de *lo* a *hi*, ambos incluidos |
| `ma_gaussian(mean, sd)` | número aleatorio con distribución normal, con la media y la desviación típica indicadas |

### El módulo turtle

`turtle.kbs` añade una tortuga: un lápiz imaginario que se dirige con órdenes como *avanza* y *gira a la derecha*, en lugar de calculando coordenadas.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

Todas sus órdenes empiezan por `tu_`. Consulta [Gráficos de tortuga](./turtle.md) para ver la lista completa.

### El módulo toolkit

`toolkit.kbs` dibuja en la ventana de gráficos elementos de interfaz de estilo clásico —botones, casillas de verificación, botones de opción, deslizadores, cuadros de número, pestañas, marcos de grupo, zonas de dibujo y campos de texto de una línea—, cada uno con su función de comprobación que le dice a tu programa si un clic del ratón ha caído sobre él.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Click me", 0)

Todas sus rutinas empiezan por `tk_`. Consulta [Kit de interfaz gráfica](./toolkit.md) para ver la lista completa y un ejemplo desarrollado.

### Programas escritos para 2.3.0

En BASIC-256 2.3.0 las rutinas de los módulos no tenían prefijo (`clamp`, `hypot`, `randint`) o tenían uno de una sola letra (`t_forward`, `t_right`). Un programa escrito para esa versión se detiene con un error en el primer nombre antiguo que llama. Para ponerlo al día, añade `ma_` delante de los nombres de math y cambia `t_` por `tu_` en los de la tortuga. Dos nombres de math cambiaron además del prefijo: `remap` ahora es `ma_map`, y `fround` ya no existe; la función integrada [Round](./round.md) hace lo mismo, `round(x, 2)`.

### Véase también

[Gráficos de tortuga](./turtle.md), [Kit de interfaz gráfica](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Sintaxis de los programas](./programsyntax.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. La biblioteca de módulos incluida forma parte del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256). Los prefijos de los módulos, las rutinas de ayuda y `toolkit.kbs` se añadieron en BASIC-256 2.3.1.
