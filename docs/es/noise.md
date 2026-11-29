---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Función)

### Formato

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) , [z](./numericexpressions.md) )

### Descripción

Devuelve un valor suave y repetible entre -1 y 1 tomado de un campo de ruido OpenSimplex. Dale un número para un valor tomado a lo largo de una línea, dos para un valor tomado de un plano, o tres para un valor tomado del espacio.

Noise no es [rand](./rand.md). Rand te da un valor sin relación con el anterior cada vez que la llamas, y por diseño nunca el mismo dos veces seguidas. Noise es un paisaje que ya está ahí: la misma coordenada siempre da el mismo valor, y coordenadas cercanas dan valores cercanos. Eso es lo que la hace útil para terrenos, nubes, texturas, caminos que serpentean y cualquier cosa que deba parecer natural y no revuelta.

El paso que das entre coordenadas decide lo rápido que cambia el valor. Pasos pequeños, como 0.01, varían despacio y dan formas amplias y onduladas; pasos grandes, como 5, caen lejos unos de otros en el campo y dan valores sin relación visible entre sí.

El campo lo fija [seed](./seed.md). Con la misma semilla obtienes el mismo paisaje en cada ejecución, que es lo que quieres mientras todavía estás trabajando en un programa. Sin semilla obtienes un paisaje distinto en cada ejecución, exactamente como con [rand](./rand.md).

El valor se acerca a -1 y a 1 sin llegar nunca del todo, así que una muestra corta no cubrirá todo el intervalo. Si necesitas un valor de 0 a 1, usa `(noise(x)+1)/2`.

La forma de una dimensión no es el campo de dos dimensiones leído a lo largo de y=0. OpenSimplex no tiene una forma propia de una dimensión, así que **noise(x)** recorre una línea del plano girada a propósito respecto a la cuadrícula: leer justo a lo largo de un eje cruzaría el campo con un ángulo repetitivo y se notaría la regularidad.

La forma de tres dimensiones es para imágenes que cambian. Dibuja con x e y como siempre y usa z como tiempo: avanza z un poco en cada fotograma y cada punto de la imagen cambia suavemente, de modo que las nubes se desplazan, el agua se ondula y el fuego parpadea en lugar de quedarse quietos. El campo está girado para que x e y se vean lo mejor posible, y por eso es z la que hay que mover. Un corte en z = 0 es un campo distinto, así que **noise(x, y, 0)** no da el mismo valor que **noise(x, y)**.

### Ejemplo

    # un paisaje ondulado dibujado a lo ancho de la ventana de gráficos
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Segundo ejemplo

    # la misma coordenada siempre da el mismo valor
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

mostrará

    0.06553833932
    0.06553833932
    -0.84611207247

### Tercer ejemplo: más detalle con octavas

**noise** te da una octava: una capa suave con un solo nivel de detalle. Los paisajes reales tienen detalle a varias escalas a la vez: colinas amplias, montículos más pequeños sobre ellas y rugosidad sobre estos. Eso se consigue sumando varias capas de ruido, cada una el doble de fina y la mitad de fuerte que la anterior. Se llama movimiento browniano fraccionario, y es un bucle corto, no algo integrado en el lenguaje:

    function fbm(x, octaves)
       # sumar capas de ruido, cada una la mitad de fuerte y el doble de detallada
       total = 0
       amplitude = 1
       frequency = 1
       maxvalue = 0
       for octave = 1 to octaves
          total = total + noise(x * frequency) * amplitude
          maxvalue = maxvalue + amplitude
          amplitude = amplitude * 0.5
          frequency = frequency * 2
       next octave
       # dividir por la fuerza total mantiene el resultado entre -1 y 1
       return total / maxvalue
    end function

    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (fbm(x * 0.005, 5) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

Dos números controlan lo que obtienes. **octaves** es cuántas capas se suman: cuatro o cinco suelen bastar, y cada capa más añade menos que la anterior. El 0.5 es la *persistencia*, cuánta fuerza conserva cada capa respecto a la anterior: por debajo de 0.5 da formas suaves y redondeadas, por encima da formas ásperas y dentadas.

El mismo bucle sirve para las formas de dos y tres dimensiones: usa `noise(x * frequency, y * frequency)` y pasa todas las coordenadas.

### Cuarto ejemplo: nubes que se mueven

    # nubes que cambian a medida que avanza z, como si pasara el tiempo
    seed 7
    graphsize 200, 200
    fastgraphics
    z = 0
    while true
       for y = 0 to graphheight-1 step 4
          for x = 0 to graphwidth-1 step 4
             v = (noise(x * 0.02, y * 0.02, z) + 1) / 2
             color rgb(v * 255, v * 255, 255)
             rect x, y, 4, 4
          next x
       next y
       refresh
       z = z + 0.05
    end while

Un paso mayor para z hace que las nubes cambien más deprisa; uno menor hace que se desplacen despacio.

### Véase también

[Rand](./rand.md), [Seed](./seed.md)

### Historial

|         |                                                          |
|---------|----------------------------------------------------------|
| 2.1.2   | Nuevo en esta versión                                    |
| 2.3     | Una tercera coordenada lee un campo de tres dimensiones  |
