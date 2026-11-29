---
title: "Gráficos de tortuga"
sidebar_label: "Gráficos de tortuga"
---

## Gráficos de tortuga

`turtle.kbs` es un [módulo](./modules.md) que viene con BASIC-256. Añade una **tortuga**: un lápiz imaginario que diriges con órdenes como *avanza* y *gira a la derecha*, en lugar de calculando coordenadas. Dibujar un cuadrado pasa a ser repetir cuatro veces una misma orden en lugar de dar cuatro parejas de extremos.

Se incorpora a un programa con una sola línea:

    include "turtle.kbs"

Todas las órdenes que añade empiezan por `tu_`, así que el vocabulario de la tortuga nunca choca con el del lenguaje, con el de tu programa ni con el de otro módulo (consulta [por qué cada nombre lleva un prefijo](./modules.md#why-every-name-has-a-prefix)). Como es un módulo y no forma parte del lenguaje, estos nombres solo existen en los programas que incluyen el archivo.

### Convenciones

Los ángulos están en **grados**, medidos **en el sentido de las agujas del reloj desde el norte**, que es lo que siempre han usado los gráficos de tortuga:

|     |     |
|-----|-----|
| 0 | norte / arriba |
| 90 | este / derecha |
| 180 | sur / abajo |
| 270 | oeste / izquierda |

Las funciones [Sin](./sin.md) y [Cos](./cos.md) del propio lenguaje usan radianes, pero la tortuga no; si ya tienes un ángulo en radianes, conviértelo con [Degrees](./degrees.md):

    call tu_right(degrees(a))

La tortuga empieza **en el centro de la ventana de gráficos, mirando al norte, con el lápiz bajado**. Nada dibuja a la propia tortuga: deja un rastro, no es un cursor en la pantalla.

### Mover la tortuga

| Orden | Efecto |
|-------------------------|--------------------------------------------------|
| `call tu_forward(d)` | avanza *d* píxeles en la dirección actual |
| `call tu_backward(d)` | retrocede *d* píxeles en sentido contrario a la dirección actual |
| `call tu_goto(x, y)` | va al punto (*x*, *y*) |
| `call tu_home()` | vuelve al centro de la ventana de gráficos |
| `call tu_reset()` | vuelve al principio: centrada, mirando al norte, con el lápiz bajado |

Cada una de ellas dibuja una línea si el lápiz está bajado, y se mueve sin dibujar si está levantado, salvo `tu_reset`, que nunca dibuja.

`tu_backward` hace retroceder a la tortuga, pero no la gira, así que la dirección no cambia. Del mismo modo, `tu_goto` lleva a la tortuga al nuevo punto sin girarla hacia él. `tu_home` solo restaura la posición y deja la dirección y el lápiz como estaban; `tu_reset` es la que lo devuelve todo a su sitio.

### Girar

| Orden | Efecto |
|-------------------------|--------------------------------------------------|
| `call tu_right(a)` | gira *a* grados en el sentido de las agujas del reloj, sin moverse |
| `call tu_left(a)` | gira *a* grados en sentido contrario, sin moverse |
| `call tu_setheading(a)` | se orienta *a* grados en el sentido de las agujas del reloj desde el norte |

`tu_right` y `tu_left` son relativas: giran la tortuga desde donde ya está mirando. `tu_setheading` es absoluta e ignora por completo la dirección anterior.

### El lápiz

| Orden | Efecto |
|-------------------------|--------------------------------------------------|
| `call tu_pendown()` | a partir de aquí la tortuga deja rastro |
| `call tu_penup()` | a partir de aquí la tortuga se mueve sin dibujar |

En el módulo solo está *si* el lápiz dibuja. *Con qué* dibuja sigue siendo cosa de las instrucciones del propio lenguaje, y se aplican a las líneas de la tortuga exactamente igual que a todo lo demás: [Color](./color.md) fija el color del lápiz, [PenWidth](./penwidth.md) su grosor y [Clg](./clg.md) borra el lienzo.

### Leer el estado de la tortuga

| Función | Devuelve |
|-------------------------|--------------------------------------------------|
| `tu_x()` | la posición x de la tortuga |
| `tu_y()` | la posición y de la tortuga |
| `tu_getheading()` | la dirección en grados, de 0 a poco menos de 360 |
| `tu_getpen()` | 1 si el lápiz está bajado, 0 si está levantado |

Permiten a un programa hacer cálculos con la tortuga, mezclar el dibujo con tortuga con el dibujo normal por coordenadas, o devolver la tortuga a donde estaba. Para poner un círculo donde está la tortuga:

    circle tu_x(), tu_y(), 5

También son lo que hace posibles las figuras con ramas: una rutina que dibuja una rama puede anotar la posición y la dirección de las que partió, y restaurarlas antes de que empiece la rama siguiente.

### Ayuda

`call tu_help()` muestra un resumen de todas las órdenes en la ventana de texto.

### Alias cortos

| Alias | Igual que |
|-------------------------|--------------------------------------------------|
| `tu_fw(d)` | `tu_forward(d)` |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)` | `tu_right(a)` |
| `tu_l(a)` | `tu_left(a)` |
| `tu_pd()` | `tu_pendown()` |
| `tu_pu()` | `tu_penup()` |

Son simples reenvíos, así que todo lo que vale para el nombre largo vale para el corto. Ten en cuenta que le quitan esos nombres a tu programa: un programa que incluye `turtle.kbs` no puede usar también `tu_r` o `tu_l` como variable.

### Ejemplo

Doce cuadrados, cada uno girado un poco más que el anterior:

    include "turtle.kbs"

    clg white
    color blue

    for n = 1 to 12
       for side = 1 to 4
          call tu_forward(140)
          call tu_right(90)
       next side
       call tu_right(30)
    next n

dibuja\
![Gráficos de tortuga](@site/static/img/wiki/turtle.png)

El bucle interior dibuja un cuadrado: avanzar y girar, cuatro veces, con un giro de 360 / 4. El bucle exterior gira 30 grados entre cuadrados, que es 360 / 12. En todo el programa no se calcula ni una coordenada.

Un recorrido más largo por el módulo, con un árbol recursivo, se incluye como `Examples/Turtle/turtle_demo.kbs`.

### Cuándo se coloca la tortuga

La tortuga se coloca con la **primera orden `tu_` que da el programa**, no cuando se incluye el archivo. Esto importa porque el punto de partida es el centro de la ventana de gráficos, y [GraphSize](./graphsize.md) suele llamarse después del include. Colocar la tortuga al usarla por primera vez permite que las dos cosas vayan en cualquier orden y que la tortuga siga empezando en el centro del lienzo en el que realmente dibujas.

Si cambias el tamaño de la ventana de gráficos *después* de que la tortuga ya se haya movido, llama a `tu_reset()` para volver a centrarla en el nuevo tamaño.

### Notas

En BASIC-256 la y de la pantalla crece **hacia abajo**, igual que en [Line](./line.md) y en todas las demás instrucciones gráficas, así que el norte es la dirección en la que y disminuye. El módulo lo tiene en cuenta; los programas que usan la tortuga no tienen que hacerlo.

El estado de la tortuga se guarda en las variables `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` y `tu_state_ready`. Son [globales](./global.md), así que evita esos cinco nombres en un programa que incluya el módulo, y cámbialas solo mediante las órdenes de arriba.

### Véase también

[Módulos](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Disponibilidad

La biblioteca de módulos incluida forma parte del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256). `turtle.kbs` se añadió en BASIC-256 2.2. En la 2.3.1 sus órdenes pasaron de `t_` a `tu_` y se añadió `tu_help`; los programas escritos para una versión anterior necesitan los nombres nuevos.
