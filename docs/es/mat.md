---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Instrucciones)

### Formato

**mat add** [destino](./variables.md) = [matrizA](./arrays.md) + [matrizB](./arrays.md)\
**mat add** [destino](./variables.md) = [matrizA](./arrays.md) + [número](./numericexpressions.md)\
**mat sub** [destino](./variables.md) = [matrizA](./arrays.md) - [matrizB](./arrays.md)\
**mat sub** [destino](./variables.md) = [matrizA](./arrays.md) - [número](./numericexpressions.md)\
**mat mul** [destino](./variables.md) = [matrizA](./arrays.md) \* [matrizB](./arrays.md)\
**mat mul** [destino](./variables.md) = [matrizA](./arrays.md) \* [número](./numericexpressions.md)\
**mat trn** [destino](./variables.md) = [matrizA](./arrays.md)\
**mat inv** [destino](./variables.md) = [matrizA](./arrays.md)

El espacio del nombre de la instrucción es opcional, así que **matadd** y **mat add** son la misma instrucción.

### Descripción

Las instrucciones **mat** hacen cálculos con [arrays](./arrays.md) enteros de una vez. No son un tipo nuevo de variable: las matrices son arrays normales de BASIC-256, creados con [Dim](./dim.md) y leídos con corchetes como cualquier otro array.

Un array se lee como **filas por columnas**, tal como lo escribe [Dim](./dim.md). Así

    dim Position(200,2)

es una matriz de 200 filas y 2 columnas:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) da el número de filas y [a\[,?\]](./arraylength.md) el número de columnas. Un array de una dimensión, **dim** a(10), cuenta como una fila de diez columnas.

El destino no tiene por qué existir antes ni tener la forma correcta: recibe la forma del resultado. El destino también puede ser una de las fuentes, así que **mat add** Position = Position + Velocity está permitido y hace lo que dice.

Los números enteros siguen siendo enteros. Sumar dos matrices de enteros da una matriz de enteros, exactamente como hace **a + b** con dos valores sueltos, y una fracción en cualquier lugar de cualquiera de las dos matrices hace que el resultado sea fraccionario. La única excepción es **mat inv**, cuyo resultado siempre es un número decimal.

#### Mat Add y Mat Sub

Suman o restan elemento a elemento. Las dos matrices deben tener el mismo número de filas y el mismo número de columnas.

    mat add C = A + B

|                 |     |                   |     |                   |
|-----------------|-----|-------------------|-----|-------------------|
| A =             |     | B =               |     | C =               |
| 1&nbsp;&nbsp;2  |  +  | 10&nbsp;&nbsp;20  |  =  | 11&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 30&nbsp;&nbsp;40  |     | 33&nbsp;&nbsp;44  |

Cuando el segundo operando es un solo número en lugar de una matriz, ese número se suma a cada elemento (o se resta de cada elemento).

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** es el producto de matrices de los matemáticos, no una multiplicación elemento a elemento. La primera matriz debe tener tantas columnas como filas tiene la segunda, y el resultado tiene las filas de la primera y las columnas de la segunda.

    mat mul C = A * B

|                 |     |                 |     |                   |
|-----------------|-----|-----------------|-----|-------------------|
| A =             |  \* | B =             |  =  | C =               |
| 1&nbsp;&nbsp;2  |     | 5&nbsp;&nbsp;6  |     | 19&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 7&nbsp;&nbsp;8  |     | 43&nbsp;&nbsp;50  |

Un vector es simplemente una matriz de una columna, así que una matriz de 3 por 3 multiplicada por un vector de 3 por 1 da un vector de 3 por 1.

Cuando el segundo operando es un solo número, cada elemento se multiplica por él.

    mat mul C = A * 2

#### Mat Trn

Trasposición. La fila r, columna c del resultado es la fila c, columna r de la fuente, así que una matriz de n por m se convierte en una de m por n.

    mat trn T = Position

|                 |     |                          |
|-----------------|-----|--------------------------|
| Position =      |     | T =                      |
| 1&nbsp;&nbsp;2  |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4  |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6  |     |                          |

#### Mat Inv

La inversa de una matriz cuadrada: la matriz que, multiplicada por la original, da la matriz identidad. Se calcula por eliminación de Gauss con pivoteo parcial, así que es tan precisa como lo permite la aritmética decimal.

    mat inv Inverse = Transformation

La matriz debe ser cuadrada y no puede ser singular. Una matriz singular (sin inversa) se notifica como error en lugar de rellenarse con números sin sentido.

### Errores

|                                                             |                                                    |
|-------------------------------------------------------------|----------------------------------------------------|
| Las dos matrices no tienen las mismas filas y columnas       | **mat add**, **mat sub**                            |
| La primera matriz tiene un número de columnas distinto del número de filas de la segunda | **mat mul**            |
| La matriz no es cuadrada                                     | **mat inv**                                        |
| La matriz es singular y no tiene inversa                     | **mat inv**                                        |
| Una fuente es un valor suelto y no un array                  | todas                                              |
| A un elemento de una fuente nunca se le ha dado un valor     | todas                                              |

Todos pueden capturarse con [Try/Catch](./try.md) u [OnError](./onerror.md).

### Ejemplo

    dim A(2,2)
    A[0,0] = 1 : A[0,1] = 2
    A[1,0] = 3 : A[1,1] = 4

    dim B(2,2)
    B[0,0] = 5 : B[0,1] = 6
    B[1,0] = 7 : B[1,1] = 8

    mat add C = A + B
    print "A + B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat sub C = B - A
    print "B - A     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * B
    print "A * B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * 10
    print "A * 10    " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat trn C = A
    print "transpose " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat inv C = A
    print "inverse   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * C
    print "A * A-1   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

muestra

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Ejemplo: un sistema de partículas

Para esto sirve **mat**. Doscientas partículas se guardan en dos matrices, una fila por partícula: Position tiene una x y una y, Velocity tiene un dx y un dy, y Acceleration tiene la fuerza sobre cada una. Todo el paso de física de las doscientas partículas son dos instrucciones, sin ningún bucle [For](./for.md). El único bucle que queda en el fotograma es el que dibuja.

    N = 200
    W = 500
    H = 500
    R = 2

    graphsize W, H
    fastgraphics

    dim Position(N,2)
    dim Velocity(N,2)
    for i = 0 to N-1
       Position[i,0] = int(rand * W)
       Position[i,1] = int(rand * H)
       Velocity[i,0] = rand * 10 - 5
       Velocity[i,1] = rand * 10 - 5
    next i

    # la gravedad, como una fuerza sobre cada partícula
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # una matriz de transformación que gira una dirección 3 grados, y la
    # matriz que deshace el giro
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # la física: 200 partículas, dos instrucciones, ningún bucle
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # y una sola multiplicación de matrices gira las 200 direcciones a la vez
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # el rebote necesita una respuesta distinta para cada partícula, que es
       # lo único que una operación de matrices no puede dar, pero lo que queda
       # de él es una comprobación y un cambio de signo
       for i = 0 to N-1
          if Position[i,0] < R then Position[i,0] = R : Velocity[i,0] = abs(Velocity[i,0])
          if Position[i,0] > W-R then Position[i,0] = W-R : Velocity[i,0] = -abs(Velocity[i,0])
          if Position[i,1] < R then Position[i,1] = R : Velocity[i,1] = abs(Velocity[i,1])
          if Position[i,1] > H-R then Position[i,1] = H-R : Velocity[i,1] = -abs(Velocity[i,1]) * 0.92
       next i

       clg
       color rgb(40,120,255)
       for i = 0 to N-1
          circle Position[i,0], Position[i,1], R
       next i
       refresh

       frame = frame + 1
       pause 0.01
    end while

dibuja\
![Mat](@site/static/img/wiki/mat.png)

Lo importante no es que el programa sea más corto, sino que los cálculos se hacen dentro de BASIC-256 en lugar de una instrucción interpretada cada vez, así que esas dos líneas cuestan más o menos lo mismo con doscientas partículas que con dos mil. Da un valor distinto a cada fila de Acceleration y cada partícula tendrá su propia fuerza, sin cambiar el bucle.

El programa se incluye con BASIC-256 como **Examples/Simulations/MatrixParticles.kbs**.

### Véase también

[ArrayBase](./arraybase.md), [Longitud de un array](./arraylength.md), [Arrays](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Operadores vectoriales](./vectoroperators.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.1.2   | Nuevo en esta versión  |
