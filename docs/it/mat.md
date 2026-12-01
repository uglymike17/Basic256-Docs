---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Istruzioni)

### Formato

**mat add** [destinazione](./variables.md) = [matriceA](./arrays.md) + [matriceB](./arrays.md)\
**mat add** [destinazione](./variables.md) = [matriceA](./arrays.md) + [numero](./numericexpressions.md)\
**mat sub** [destinazione](./variables.md) = [matriceA](./arrays.md) - [matriceB](./arrays.md)\
**mat sub** [destinazione](./variables.md) = [matriceA](./arrays.md) - [numero](./numericexpressions.md)\
**mat mul** [destinazione](./variables.md) = [matriceA](./arrays.md) \* [matriceB](./arrays.md)\
**mat mul** [destinazione](./variables.md) = [matriceA](./arrays.md) \* [numero](./numericexpressions.md)\
**mat trn** [destinazione](./variables.md) = [matriceA](./arrays.md)\
**mat inv** [destinazione](./variables.md) = [matriceA](./arrays.md)

Lo spazio nel nome dell'istruzione è facoltativo, quindi **matadd** e **mat add** sono la stessa istruzione.

### Descrizione

Le istruzioni **mat** fanno calcoli su interi [array](./arrays.md) in un colpo solo. Non sono un nuovo tipo di variabile — le matrici sono normali array di BASIC-256, creati con [Dim](./dim.md) e letti con le parentesi quadre come qualunque altro array.

Un array si legge come **righe per colonne**, nel modo in cui lo scrive [Dim](./dim.md). Quindi

    dim Position(200,2)

è una matrice di 200 righe e 2 colonne:

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) dà il numero di righe e [a\[,?\]](./arraylength.md) il numero di colonne. Un array unidimensionale, **dim** a(10), conta come una riga di dieci colonne.

La destinazione non deve esistere prima, e non deve avere la forma giusta — riceve la forma della risposta. La destinazione può anche essere una delle sorgenti, quindi **mat add** Position = Position + Velocity è consentito e fa ciò che dice.

I numeri interi restano interi. Sommare due matrici di interi dà una matrice di interi, esattamente come fa **a + b** per due valori singoli, e una frazione in un punto qualsiasi di una delle due matrici rende la risposta una frazione. L'unica eccezione è **mat inv**, la cui risposta è sempre un numero decimale.

#### Mat Add e Mat Sub

Sommano o sottraggono elemento per elemento. Entrambe le matrici devono avere lo stesso numero di righe e lo stesso numero di colonne.

    mat add C = A + B

|                 |     |                   |     |                   |
|-----------------|-----|-------------------|-----|-------------------|
| A =             |     | B =               |     | C =               |
| 1&nbsp;&nbsp;2  |  +  | 10&nbsp;&nbsp;20  |  =  | 11&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 30&nbsp;&nbsp;40  |     | 33&nbsp;&nbsp;44  |

Quando il secondo operando è un numero singolo invece di una matrice, quel numero viene sommato a (o sottratto da) ogni elemento.

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** è il prodotto tra matrici dei matematici, non una moltiplicazione elemento per elemento. La prima matrice deve avere tante colonne quante sono le righe della seconda, e la risposta ha le righe della prima e le colonne della seconda.

    mat mul C = A * B

|                 |     |                 |     |                   |
|-----------------|-----|-----------------|-----|-------------------|
| A =             |  \* | B =             |  =  | C =               |
| 1&nbsp;&nbsp;2  |     | 5&nbsp;&nbsp;6  |     | 19&nbsp;&nbsp;22  |
| 3&nbsp;&nbsp;4  |     | 7&nbsp;&nbsp;8  |     | 43&nbsp;&nbsp;50  |

Un vettore è semplicemente una matrice con una colonna, quindi una matrice 3 per 3 moltiplicata per un vettore 3 per 1 dà un vettore 3 per 1.

Quando il secondo operando è un numero singolo, ogni elemento viene moltiplicato per esso.

    mat mul C = A * 2

#### Mat Trn

Trasposta. La riga r, colonna c della risposta è la riga c, colonna r della sorgente, quindi una matrice n per m diventa una matrice m per n.

    mat trn T = Position

|                 |     |                          |
|-----------------|-----|--------------------------|
| Position =      |     | T =                      |
| 1&nbsp;&nbsp;2  |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4  |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6  |     |                          |

#### Mat Inv

L'inversa di una matrice quadrata — la matrice che, moltiplicata per l'originale, dà la matrice identità. Viene calcolata con l'eliminazione di Gauss con pivot parziale, quindi è precisa quanto lo permette l'aritmetica decimale.

    mat inv Inverse = Transformation

La matrice deve essere quadrata e non deve essere singolare. Una matrice singolare (senza inversa) viene segnalata come errore invece di essere riempita con numeri senza senso.

### Errori

|                                                             |                                                    |
|-------------------------------------------------------------|----------------------------------------------------|
| Le due matrici non hanno le stesse righe e colonne           | **mat add**, **mat sub**                            |
| La prima matrice ha un numero di colonne diverso dal numero di righe della seconda | **mat mul**                   |
| La matrice non è quadrata                                    | **mat inv**                                        |
| La matrice è singolare e non ha inversa                      | **mat inv**                                        |
| Una sorgente è un valore singolo invece di un array          | tutte                                              |
| A un elemento di una sorgente non è mai stato dato un valore | tutte                                              |

Tutti questi errori si possono intercettare con [Try/Catch](./try.md) o [OnError](./onerror.md).

### Esempio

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

visualizza

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transpose 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Esempio - un sistema di particelle

È proprio a questo che serve **mat**. Duecento particelle sono contenute in due matrici, una riga ciascuna: Position contiene una x e una y, Velocity una dx e una dy, e Acceleration la forza su ciascuna. L'intero passo di fisica per tutte le duecento particelle è fatto di due istruzioni, e non contiene nessun ciclo [For](./for.md). L'unico ciclo rimasto nel fotogramma è quello che disegna.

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

    # la gravità, come forza su ogni particella
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # una matrice di trasformazione che ruota una direzione di 3 gradi, e la
    # matrice che annulla la rotazione
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # la fisica: 200 particelle, due istruzioni, nessun ciclo
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # e una moltiplicazione di matrici ruota tutte le 200 direzioni insieme
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # il rimbalzo richiede una risposta diversa per ogni particella, che è
       # l'unica cosa che un'operazione tra matrici non può dare -- ma ne resta
       # solo un test e un cambio di segno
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

disegna\
![Mat](@site/static/img/wiki/mat.png)

Il punto non è che il programma sia più corto. È che l'aritmetica avviene dentro BASIC-256 invece che un'istruzione interpretata alla volta, quindi le stesse due righe costano più o meno lo stesso che le particelle siano duecento o duemila. Dai a ogni riga di Acceleration un valore diverso e ogni particella avrà la sua forza, senza cambiare il ciclo.

Il programma è incluso in BASIC-256 come **Examples/Simulations/MatrixParticles.kbs**.

### Vedi anche

[ArrayBase](./arraybase.md), [Lunghezza degli array](./arraylength.md), [Arrays](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.1.2 | Nuovo in questa versione |
