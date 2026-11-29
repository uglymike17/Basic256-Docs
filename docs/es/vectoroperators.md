---
title: "Operadores vectoriales"
sidebar_label: "Operadores vectoriales"
---

## Dot, Cross, Norm, Unit

### Formato

[vectorA](./arrays.md) **dot** [vectorB](./arrays.md)\
[vectorA](./arrays.md) **cross** [vectorB](./arrays.md)\
**norm** ( [vector](./arrays.md) )\
**unit** ( [vector](./arrays.md) )

### Descripción

Los operadores vectoriales hacen la aritmética de los vectores con [arrays](./arrays.md) normales de BASIC-256. No son un tipo nuevo de variable: un vector es simplemente un array con los números del vector, creado con [Dim](./dim.md) o escrito como un [array literal](./arrays.md).

    Velocity = {3, 4}          # un vector de dos dimensiones
    Facing = {0, 0, 1}         # uno de tres dimensiones

Un array se lee como una simple lista de sus elementos, en el orden en que están guardados, así que una fila, una columna y lo que devuelva [Mat Trn](./mat.md) funcionan todos como vectores. Solo tiene que coincidir el **número** de elementos de los dos lados, no la forma.

| Operador | Da | Descripción |
|----|----|----|
| a **dot** b | un número | El producto escalar. Cuánto apuntan los dos vectores en la misma dirección. |
| a **cross** b | un vector, o un número | El producto vectorial. Un vector cuando los dos lados tienen tres elementos; el número de giro cuando los dos tienen dos. |
| **norm**(v) | un número | La longitud del vector. |
| **unit**(v) | un vector | El mismo vector escalado a longitud uno. |

Los números enteros siguen siendo enteros. El producto escalar de dos vectores de enteros es un entero, exactamente como **a \* b** con dos valores sueltos, y una fracción en cualquier lugar hace que el resultado sea fraccionario. **norm** y **unit** son la excepción: una raíz cuadrada no es un número entero salvo por casualidad, así que sus resultados siempre son números decimales.

#### Dot

**a dot b** multiplica los dos vectores elemento a elemento y suma los resultados.

    print {1,2,3} dot {4,5,6}

muestra

    32

porque 1×4 + 2×5 + 3×6 es 32.

El producto escalar es el mismo se escriba en el orden que se escriba, y vale cero exactamente cuando los dos vectores son perpendiculares. También es **norm**(a) × **norm**(b) × el coseno del ángulo entre ellos, que es la forma habitual de obtener ese ángulo:

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Los dos vectores deben tener el mismo número de elementos. Sirve cualquier número de elementos: dos, tres o cien.

#### Cross

**a cross b** en tres dimensiones da el vector perpendicular a los dos:

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

muestra

    -3,6,-3

El resultado toma la forma del vector de la izquierda, así que una fila multiplicada vectorialmente por cualquier cosa da una fila, y una columna da una columna.

**a cross b** en dos dimensiones da un solo número en lugar de un vector: el número que sería el tercer elemento del resultado en tres dimensiones:

    print {3,4} cross {5,6}

muestra

    -2

El signo de ese número indica en qué sentido giran los dos vectores, y así es como un programa en dos dimensiones calcula un momento de fuerza, un orden de recorrido o en qué lado de una línea queda un punto. Vale cero cuando los dos vectores son paralelos.

Un producto vectorial con un número de elementos distinto de dos o tres es un error.

#### Norm

**norm**(v) es la longitud del vector: la raíz cuadrada de la suma de los cuadrados de sus elementos, que es lo mismo que la raíz cuadrada de **v dot v**.

    print norm({3,4})

muestra

    5.0

Funciona con cualquier número de elementos, y el resultado siempre es un número decimal.

#### Unit

**unit**(v) es el mismo vector escalado a longitud uno, con la forma que tenía. Es una dirección sin la distancia, que es lo que necesita un programa siempre que algo deba moverse a una velocidad fija sin importar lo lejos que esté su objetivo.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

muestra

    0.6,0.8

Todos los elementos del resultado son números decimales. **unit** de un vector sin longitud —uno cuyos elementos son todos cero— es un error, porque no hay ninguna dirección que devolver.

#### Orden de las operaciones

**cross** tiene más prioridad que **dot**, y los dos tienen más prioridad que una comparación, así que los dos productos triples se leen tal como se escriben en el papel y un producto escalar puede compararse sin paréntesis:

    a dot b cross c        es    a dot (b cross c)
    a cross b dot c        es    (a cross b) dot c
    if a dot b = 0 then    es    if (a dot b) = 0 then

Consulta [Orden de las operaciones](./orderofoperators.md) para ver dónde quedan entre los demás.

### Ejemplo

    # el ángulo entre dos vectores, y la dirección perpendicular a los dos

    a = {1, 0, 0}
    b = {0, 1, 0}

    print "a dot b       = "; a dot b
    print "angle         = "; degrees(acos((a dot b) / (norm(a) * norm(b)))); " degrees"

    c = a cross b
    print "a cross b     = "; c[0,0]; ","; c[0,1]; ","; c[0,2]
    print "at right angles to a  "; (c dot a) = 0
    print "at right angles to b  "; (c dot b) = 0

    print "length of {3,4,12} = "; norm({3,4,12})

    u = unit({3, 4})
    print "unit of {3,4} = "; u[0,0]; ","; u[0,1]
    print "and its length = "; norm(u)

mostrará

    a dot b       = 0
    angle         = 90 degrees
    a cross b     = 0,0,1
    at right angles to a  1
    at right angles to b  1
    length of {3,4,12} = 13.0
    unit of {3,4} = 0.6,0.8
    and its length = 1.0

### Errores

Todos pueden capturarse con [Try](./try.md) u [OnError](./onerror.md).

| Error | Causa |
|----|----|
| 136 | Un operando no es un array. |
| 137 | **dot** o **cross** recibieron dos vectores con distinto número de elementos. |
| 138 | **cross** recibió vectores que no tienen ni dos ni tres elementos. |
| 139 | A un elemento del vector nunca se le ha dado un valor. |
| 140 | **unit** recibió un vector de longitud cero. |

### Un ejemplo más largo

El programa **Examples/Physics/VectorProducts.kbs**, incluido con BASIC-256, recorre uno por uno los cuatro operadores: el ángulo entre dos flechas con **dot**, en qué lado de una línea queda un punto con el **cross** de dos dimensiones, una bola que persigue al ratón a velocidad constante con **unit**, y un triángulo que gira iluminado según la dirección hacia la que mira, que es **unit** del producto **cross** de dos de sus lados, sombreado por su producto **dot** con la luz.

### Véase también

[Longitud de un array](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operadores](./operators.md), [Orden de las operaciones](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |
