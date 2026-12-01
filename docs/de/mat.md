---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Anweisungen)

### Format

**mat add** [Ziel](./variables.md) = [MatrixA](./arrays.md) + [MatrixB](./arrays.md)\
**mat add** [Ziel](./variables.md) = [MatrixA](./arrays.md) + [Zahl](./numericexpressions.md)\
**mat sub** [Ziel](./variables.md) = [MatrixA](./arrays.md) - [MatrixB](./arrays.md)\
**mat sub** [Ziel](./variables.md) = [MatrixA](./arrays.md) - [Zahl](./numericexpressions.md)\
**mat mul** [Ziel](./variables.md) = [MatrixA](./arrays.md) \* [MatrixB](./arrays.md)\
**mat mul** [Ziel](./variables.md) = [MatrixA](./arrays.md) \* [Zahl](./numericexpressions.md)\
**mat trn** [Ziel](./variables.md) = [MatrixA](./arrays.md)\
**mat inv** [Ziel](./variables.md) = [MatrixA](./arrays.md)

Das Leerzeichen im Namen der Anweisung ist optional, **matadd** und **mat add** sind also dieselbe Anweisung.

### Beschreibung

Die **mat**-Anweisungen rechnen mit ganzen [Arrays](./arrays.md) auf einmal. Sie sind keine neue Art von Variable – die Matrizen sind gewöhnliche BASIC-256-Arrays, mit [Dim](./dim.md) angelegt und wie jedes andere Array mit eckigen Klammern gelesen.

Ein Array wird als **Zeilen mal Spalten** gelesen, so wie [Dim](./dim.md) es schreibt. Also ist

    dim Position(200,2)

eine Matrix mit 200 Zeilen und 2 Spalten:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) liefert die Anzahl der Zeilen und [a\[,?\]](./arraylength.md) die Anzahl der Spalten. Ein eindimensionales Array, **dim** a(10), zählt als eine Zeile mit zehn Spalten.

Das Ziel muss vorher nicht existieren und nicht die richtige Form haben – es bekommt die Form des Ergebnisses. Das Ziel darf auch eine der Quellen sein; **mat add** Position = Position + Velocity ist also erlaubt und tut, was es sagt.

Ganze Zahlen bleiben ganze Zahlen. Die Addition zweier Matrizen aus ganzen Zahlen ergibt eine Matrix aus ganzen Zahlen, genau wie **a + b** bei zwei Einzelwerten, und eine Bruchzahl irgendwo in einer der Matrizen macht das Ergebnis zu Bruchzahlen. Die einzige Ausnahme ist **mat inv**, dessen Ergebnis immer aus Dezimalzahlen besteht.

#### Mat Add und Mat Sub

Addieren oder subtrahieren Element für Element. Beide Matrizen müssen gleich viele Zeilen und gleich viele Spalten haben.

    mat add C = A + B

|                 |     |                   |     |                   |
|-----------------|-----|-------------------|-----|-------------------|
| A =             |     | B =               |     | C =               |
| 1&nbsp;&nbsp;2  |  +  | 10&nbsp;&nbsp;20  |  =  | 11&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 30&nbsp;&nbsp;40  |     | 33&nbsp;&nbsp;44  |

Ist der zweite Operand eine einzelne Zahl statt einer Matrix, wird diese Zahl zu jedem Element addiert (bzw. davon subtrahiert).

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** ist das Matrizenprodukt der Mathematik, keine Multiplikation Element für Element. Die erste Matrix muss so viele Spalten haben, wie die zweite Zeilen hat, und das Ergebnis hat die Zeilen der ersten und die Spalten der zweiten.

    mat mul C = A * B

|                 |     |                 |     |                   |
|-----------------|-----|-----------------|-----|-------------------|
| A =             |  \* | B =             |  =  | C =               |
| 1&nbsp;&nbsp;2  |     | 5&nbsp;&nbsp;6  |     | 19&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 7&nbsp;&nbsp;8  |     | 43&nbsp;&nbsp;50  |

Ein Vektor ist einfach eine Matrix mit einer Spalte; eine 3-mal-3-Matrix mal ein 3-mal-1-Vektor ergibt also einen 3-mal-1-Vektor.

Ist der zweite Operand eine einzelne Zahl, wird jedes Element damit multipliziert.

    mat mul C = A * 2

#### Mat Trn

Transponieren. Zeile r, Spalte c des Ergebnisses ist Zeile c, Spalte r der Quelle; aus einer n-mal-m-Matrix wird also eine m-mal-n-Matrix.

    mat trn T = Position

|                 |     |                          |
|-----------------|-----|--------------------------|
| Position =      |     | T =                      |
| 1&nbsp;&nbsp;2  |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4  |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6  |     |                          |

#### Mat Inv

Die Inverse einer quadratischen Matrix – die Matrix, die mit der ursprünglichen multipliziert die Einheitsmatrix ergibt. Sie wird mit dem gaußschen Eliminationsverfahren mit Teilpivotisierung berechnet und ist deshalb so genau, wie Dezimalarithmetik es zulässt.

    mat inv Inverse = Transformation

Die Matrix muss quadratisch sein und darf nicht singulär sein. Eine singuläre Matrix (eine ohne Inverse) wird als Fehler gemeldet, statt mit sinnlosen Zahlen gefüllt zu werden.

### Fehler

|                                                             |                                                    |
|-------------------------------------------------------------|----------------------------------------------------|
| Die beiden Matrizen haben nicht dieselben Zeilen und Spalten | **mat add**, **mat sub**                            |
| Die erste Matrix hat eine andere Anzahl Spalten, als die zweite Zeilen hat | **mat mul**                          |
| Die Matrix ist nicht quadratisch                             | **mat inv**                                        |
| Die Matrix ist singulär und hat keine Inverse                | **mat inv**                                        |
| Eine Quelle ist ein einzelner Wert statt eines Arrays        | alle                                               |
| Einem Element einer Quelle wurde nie ein Wert gegeben        | alle                                               |

Alle lassen sich mit [Try/Catch](./try.md) oder [OnError](./onerror.md) abfangen.

### Beispiel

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

gibt aus

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Beispiel – ein Partikelsystem

Genau dafür ist **mat** da. Zweihundert Partikel stehen in zwei Matrizen, eine Zeile pro Partikel: Position enthält ein x und ein y, Velocity ein dx und ein dy, und Acceleration die Kraft auf jedes Partikel. Der gesamte Physikschritt für alle zweihundert Partikel besteht aus zwei Anweisungen, ganz ohne [For](./for.md)-Schleife. Die einzige Schleife, die im Bild bleibt, ist die zum Zeichnen.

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

    # Schwerkraft als Kraft auf jedes Partikel
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # eine Transformationsmatrix, die eine Richtung um 3 Grad dreht, und die
    # Matrix, die das rückgängig macht
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # die Physik: 200 Partikel, zwei Anweisungen, keine Schleife
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # und eine einzige Matrizenmultiplikation dreht alle 200 Richtungen auf einmal
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # das Abprallen braucht für jedes Partikel eine andere Antwort, und genau das
       # kann eine Matrizenoperation nicht liefern -- aber übrig bleiben davon nur
       # ein Test und ein Vorzeichenwechsel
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

zeichnet\
![Mat](@site/static/img/wiki/mat.png)

Es geht nicht darum, dass das Programm kürzer ist. Es geht darum, dass die Rechnung in BASIC-256 selbst stattfindet statt Anweisung für Anweisung im Interpreter; dieselben zwei Zeilen kosten deshalb ungefähr gleich viel, ob es zweihundert Partikel sind oder zweitausend. Gib jeder Zeile von Acceleration einen anderen Wert, und jedes Partikel hat seine eigene Kraft, ohne dass sich an der Schleife etwas ändert.

Das Programm liegt BASIC-256 als **Examples/Simulations/MatrixParticles.kbs** bei.

### Siehe auch

[ArrayBase](./arraybase.md), [Array-Längen](./arraylength.md), [Arrays](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Vektoroperatoren](./vectoroperators.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.1.2   | Neu in dieser Version |
