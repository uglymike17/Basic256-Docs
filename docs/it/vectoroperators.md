---
title: "Operatori vettoriali"
sidebar_label: "Operatori vettoriali"
---

## Dot, Cross, Norm, Unit

### Formato

[vettoreA](./arrays.md) **dot** [vettoreB](./arrays.md)\
[vettoreA](./arrays.md) **cross** [vettoreB](./arrays.md)\
**norm** ( [vettore](./arrays.md) )\
**unit** ( [vettore](./arrays.md) )

### Descrizione

Gli operatori vettoriali fanno l'aritmetica dei vettori su normali [array](./arrays.md) di BASIC-256. Non sono un nuovo tipo di variabile — un vettore è solo un array che contiene i numeri del vettore, creato con [Dim](./dim.md) o scritto come [array letterale](./arrays.md).

    Velocity = {3, 4}          # un vettore bidimensionale
    Facing = {0, 0, 1}         # uno tridimensionale

Un array viene letto come un semplice elenco dei suoi elementi, nell'ordine in cui sono memorizzati, quindi una riga, una colonna e quello che restituisce [Mat Trn](./mat.md) funzionano tutti come vettori. Tra le due parti deve coincidere solo il **numero** di elementi — non la forma.

| Operatore | Dà | Descrizione |
|----|----|----|
| a **dot** b | un numero | Il prodotto scalare. Quanto i due vettori puntano nello stesso verso. |
| a **cross** b | un vettore, o un numero | Il prodotto vettoriale. Un vettore quando entrambe le parti hanno tre elementi; il singolo numero di rotazione quando ne hanno due. |
| **norm**(v) | un numero | La lunghezza del vettore. |
| **unit**(v) | un vettore | Lo stesso vettore ridotto a lunghezza uno. |

I numeri interi restano interi. Il prodotto scalare di due vettori di interi è un intero, esattamente come **a \* b** per due valori singoli, e una frazione in qualunque punto rende la risposta una frazione. **norm** e **unit** sono l'eccezione — una radice quadrata non è un numero intero se non per caso, quindi le loro risposte sono sempre numeri decimali.

#### Dot

**a dot b** moltiplica i due vettori elemento per elemento e somma i risultati.

    print {1,2,3} dot {4,5,6}

visualizza

    32

perché 1×4 + 2×5 + 3×6 fa 32.

Il prodotto scalare è lo stesso in qualunque ordine lo si scriva, ed è zero esattamente quando i due vettori sono perpendicolari. È anche **norm**(a) × **norm**(b) × il coseno dell'angolo tra loro, che è il modo abituale per ottenere quell'angolo:

    cosine = (a dot b) / (norm(a) * norm(b))
    print degrees(acos(cosine))

Entrambi i vettori devono avere lo stesso numero di elementi. Va bene qualunque numero di elementi — due, tre o cento.

#### Cross

**a cross b** in tre dimensioni dà il vettore perpendicolare a entrambi:

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]

visualizza

    -3,6,-3

La risposta prende la forma del vettore di sinistra, quindi una riga moltiplicata per qualunque cosa dà una riga e una colonna dà una colonna.

**a cross b** in due dimensioni dà un solo numero invece di un vettore — il numero che sarebbe il terzo elemento della risposta tridimensionale:

    print {3,4} cross {5,6}

visualizza

    -2

Il segno di quel numero dice in che verso ruotano i due vettori, ed è così che un programma bidimensionale trova un momento torcente, un verso di avvolgimento, o da quale lato di una retta cade un punto. È zero quando i due vettori sono paralleli.

Un prodotto vettoriale con un numero di elementi diverso da due o tre è un errore.

#### Norm

**norm**(v) è la lunghezza del vettore — la radice quadrata della somma dei quadrati dei suoi elementi, che è la stessa cosa della radice quadrata di **v dot v**.

    print norm({3,4})

visualizza

    5.0

Funziona con qualunque numero di elementi, e la risposta è sempre un numero decimale.

#### Unit

**unit**(v) è lo stesso vettore ridotto a lunghezza uno, con la forma che aveva. È una direzione senza la distanza, che è ciò che serve a un programma ogni volta che qualcosa deve muoversi a velocità costante per quanto lontano sia l'obiettivo.

    u = unit({3,4})
    print u[0,0]; ","; u[0,1]

visualizza

    0.6,0.8

Ogni elemento della risposta è un numero decimale. **unit** di un vettore senza lunghezza — con tutti gli elementi a zero — è un errore, perché non c'è nessuna direzione da restituire.

#### Ordine delle operazioni

**cross** lega più strettamente di **dot**, ed entrambi legano più strettamente di un confronto, così i due prodotti tripli si leggono come si scrivono sulla carta e un prodotto scalare si può confrontare senza parentesi:

    a dot b cross c        è    a dot (b cross c)
    a cross b dot c        è    (a cross b) dot c
    if a dot b = 0 then    è    if (a dot b) = 0 then

Vedi l'[ordine delle operazioni](./orderofoperators.md) per sapere dove si collocano rispetto agli altri.

### Esempio

    # l'angolo tra due vettori, e la direzione perpendicolare a entrambi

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

visualizzerà

    a dot b       = 0
    angle         = 90 degrees
    a cross b     = 0,0,1
    at right angles to a  1
    at right angles to b  1
    length of {3,4,12} = 13.0
    unit of {3,4} = 0.6,0.8
    and its length = 1.0

### Errori

Tutti questi errori si possono intercettare con [Try](./try.md) o [OnError](./onerror.md).

| Errore | Causa |
|----|----|
| 136 | Un operando non è un array. |
| 137 | **dot** o **cross** hanno ricevuto due vettori con un numero diverso di elementi. |
| 138 | **cross** ha ricevuto vettori con un numero di elementi diverso da due o tre. |
| 139 | A un elemento del vettore non è mai stato dato un valore. |
| 140 | **unit** ha ricevuto un vettore di lunghezza zero. |

### Un esempio più lungo

Il programma **Examples/Physics/VectorProducts.kbs**, incluso in BASIC-256, prende a turno ciascuno dei quattro operatori: l'angolo tra due frecce con **dot**, da quale lato di una retta cade un punto con il **cross** bidimensionale, una palla che insegue il mouse a velocità costante con **unit**, e un triangolo che ruota illuminato secondo la direzione verso cui è rivolto — che è **unit** del prodotto **cross** di due suoi lati, ombreggiato con il suo prodotto **dot** con la luce.

### Vedi anche

[Lunghezza degli array](./arraylength.md), [Arrays](./arrays.md), [Dim](./dim.md), [Mat](./mat.md), [OnError](./onerror.md), [Operators](./operators.md), [Ordine delle operazioni](./orderofoperators.md), [Sqr](./sqr.md), [Try](./try.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
