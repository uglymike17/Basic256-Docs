---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Opdrachten)

### Formaat

**mat add** [bestemming](./variables.md) = [matrixA](./arrays.md) + [matrixB](./arrays.md)\
**mat add** [bestemming](./variables.md) = [matrixA](./arrays.md) + [getal](./numericexpressions.md)\
**mat sub** [bestemming](./variables.md) = [matrixA](./arrays.md) - [matrixB](./arrays.md)\
**mat sub** [bestemming](./variables.md) = [matrixA](./arrays.md) - [getal](./numericexpressions.md)\
**mat mul** [bestemming](./variables.md) = [matrixA](./arrays.md) \* [matrixB](./arrays.md)\
**mat mul** [bestemming](./variables.md) = [matrixA](./arrays.md) \* [getal](./numericexpressions.md)\
**mat trn** [bestemming](./variables.md) = [matrixA](./arrays.md)\
**mat inv** [bestemming](./variables.md) = [matrixA](./arrays.md)

De spatie in de naam van de opdracht mag je weglaten, dus **matadd** en **mat add** zijn dezelfde opdracht.

### Beschrijving

De opdrachten **mat** rekenen in één keer met hele [tabellen](./arrays.md). Het is geen nieuwe soort variabele — de matrices zijn gewone tabellen van BASIC-256, gemaakt met [Dim](./dim.md) en uitgelezen met vierkante haken, zoals elke andere tabel.

Een tabel wordt gelezen als **rijen maal kolommen**, zoals [Dim](./dim.md) ze schrijft. Dus

    dim Position(200,2)

is een matrix met 200 rijen en 2 kolommen:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) geeft het aantal rijen en [a\[,?\]](./arraylength.md) het aantal kolommen. Een eendimensionale tabel, **dim** a(10), telt als één rij met tien kolommen.

De bestemming hoeft vooraf niet te bestaan, en ze hoeft niet de juiste vorm te hebben — ze krijgt de vorm van het antwoord. De bestemming mag ook een van de bronnen zijn, dus **mat add** Position = Position + Velocity mag en doet wat het zegt.

Gehele getallen blijven gehele getallen. Twee matrices met gehele getallen optellen geeft een matrix met gehele getallen, precies zoals **a + b** dat doet voor twee losse waarden, en een breuk ergens in een van beide matrices maakt van het antwoord een breuk. De enige uitzondering is **mat inv**, waarvan het antwoord altijd een decimaal getal is.

#### Mat Add en Mat Sub

Telt element per element op of trekt element per element af. Beide matrices moeten evenveel rijen en evenveel kolommen hebben.

    mat add C = A + B

|                |     |                  |     |                  |
|----------------|-----|------------------|-----|------------------|
| A =            |     | B =              |     | C =              |
| 1&nbsp;&nbsp;2 | +   | 10&nbsp;&nbsp;20 | =   | 11&nbsp;&nbsp;22 |
| 3&nbsp;&nbsp;4 |     | 30&nbsp;&nbsp;40 |     | 33&nbsp;&nbsp;44 |

Is de tweede operand een los getal in plaats van een matrix, dan wordt dat getal bij elk element opgeteld (of ervan afgetrokken).

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** is het matrixproduct van de wiskundigen, geen vermenigvuldiging element per element. De eerste matrix moet evenveel kolommen hebben als de tweede rijen heeft, en het antwoord heeft de rijen van de eerste en de kolommen van de tweede.

    mat mul C = A * B

|                |     |                |     |                  |
|----------------|-----|----------------|-----|------------------|
| A =            | \*  | B =            | =   | C =              |
| 1&nbsp;&nbsp;2 |     | 5&nbsp;&nbsp;6 |     | 19&nbsp;&nbsp;22 |
| 3&nbsp;&nbsp;4 |     | 7&nbsp;&nbsp;8 |     | 43&nbsp;&nbsp;50 |

Een vector is gewoon een matrix met één kolom, dus een matrix van 3 bij 3 vermenigvuldigd met een vector van 3 bij 1 geeft een vector van 3 bij 1.

Is de tweede operand een los getal, dan wordt elk element ermee vermenigvuldigd.

    mat mul C = A * 2

#### Mat Trn

Transponeren. Rij r, kolom c van het antwoord is rij c, kolom r van de bron, dus een matrix van n bij m wordt een matrix van m bij n.

    mat trn T = Position

|                |     |                             |
|----------------|-----|-----------------------------|
| Position =     |     | T =                         |
| 1&nbsp;&nbsp;2 |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4 |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6 |     |                             |

#### Mat Inv

De inverse van een vierkante matrix — de matrix die, vermenigvuldigd met de oorspronkelijke, de eenheidsmatrix geeft. Ze wordt berekend met Gauss-eliminatie met gedeeltelijke pivotering, zodat ze zo nauwkeurig is als rekenen met decimale getallen toelaat.

    mat inv Inverse = Transformation

De matrix moet vierkant zijn, en hij mag niet singulier zijn. Een singuliere matrix (een matrix zonder inverse) wordt als fout gemeld, in plaats van gevuld met getallen die niets betekenen.

### Fouten

|                                                                            |                          |
|----------------------------------------------------------------------------|--------------------------|
| De twee matrices hebben niet evenveel rijen en kolommen                    | **mat add**, **mat sub** |
| De eerste matrix heeft een ander aantal kolommen dan de tweede rijen heeft | **mat mul**              |
| De matrix is niet vierkant                                                 | **mat inv**              |
| De matrix is singulier en heeft geen inverse                               | **mat inv**              |
| Een bron is een losse waarde in plaats van een tabel                       | alle                     |
| Een element van een bron heeft nooit een waarde gekregen                   | alle                     |

Al deze fouten kan je opvangen met [Try/Catch](./try.md) of [OnError](./onerror.md).

### Voorbeeld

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

toont

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Voorbeeld - Een deeltjessysteem

Hiervoor is **mat** gemaakt. Tweehonderd deeltjes zitten in twee matrices, met één rij per deeltje: Position bevat een x en een y, Velocity een dx en een dy, en Acceleration de kracht op elk deeltje. De hele natuurkundige stap voor alle tweehonderd deeltjes bestaat uit twee opdrachten, en er zit helemaal geen [For](./for.md)-lus in. De enige lus die in het beeld overblijft, is die om te tekenen.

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

    # zwaartekracht, als een kracht op elk deeltje
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # een transformatiematrix die een richting 3 graden draait, en de
    # matrix die dat weer ongedaan maakt
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # de natuurkunde: 200 deeltjes, twee opdrachten, geen lus
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # en één matrixvermenigvuldiging draait alle 200 richtingen tegelijk
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # stuiteren vraagt een ander antwoord voor elk deeltje, en dat is het enige
       # wat een matrixbewerking niet kan geven -- maar wat ervan overblijft, is
       # een test en een tekenwissel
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

tekent\
![Mat](@site/static/img/wiki/mat.png)

Het gaat er niet om dat het programma korter is. Het rekenwerk gebeurt binnen BASIC-256 in plaats van één geïnterpreteerde opdracht tegelijk, dus dezelfde twee regels kosten ongeveer even veel, of er nu tweehonderd deeltjes zijn of tweeduizend. Geef elke rij van Acceleration een andere waarde, en elk deeltje heeft zijn eigen kracht, zonder dat de lus verandert.

Het programma zit bij BASIC-256 als **Examples/Simulations/MatrixParticles.kbs**.

### Zie ook

[ArrayBase](./arraybase.md), [Array Lengths](./arraylength.md), [Arrays](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Geschiedenis

|       |                      |
|-------|----------------------|
| 2.1.2 | Nieuw in deze versie |
