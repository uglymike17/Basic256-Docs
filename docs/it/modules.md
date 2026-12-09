---
title: "Moduli"
sidebar_label: "Moduli"
---

## Moduli

Un **modulo** è un normale file sorgente di BASIC-256 (`.kbs`) che contiene funzioni e subroutine da portare in un programma con l'istruzione [Include](./include.md). Invece di copiare le stesse routine di aiuto in ogni programma, le tieni in un file e lo includi:

    include "math.kbs"

L'`include` avviene **al momento della compilazione** — quando premi Esegui, il testo del modulo viene inserito nel programma prima dell'esecuzione, esattamente come se l'avessi scritto tu. Tutto ciò che il modulo definisce (funzioni, subroutine e le variabili che imposta) diventa disponibile per il resto del programma.

### Dove vengono cercati i moduli

Quando scrivi `include "math.kbs"`, BASIC-256 cerca il file in tre posti, in quest'ordine:

1. Il percorso esattamente come è scritto (relativo al programma, o un percorso assoluto).
2. Accanto al programma BASIC-256 (la cartella dell'eseguibile).
3. La cartella **Modules** fornita con BASIC-256.

Grazie al terzo passo, i moduli forniti con BASIC-256 — `math.kbs`, `turtle.kbs` e `toolkit.kbs` — si possono includere con il solo nome da qualunque programma, ovunque sia salvato. I tuoi moduli possono essere messi in quella cartella, oppure tenuti accanto al programma e inclusi con un percorso relativo.

Un'istruzione `include` deve stare da sola sulla sua riga, e i programmi possono annidare gli include fino a dieci livelli.

### Perché ogni nome ha un prefisso {#why-every-name-has-a-prefix}

Ogni funzione e subroutine di un modulo fornito inizia con due lettere e un trattino basso che indicano il modulo da cui proviene:

| Prefisso | Modulo | Esempio |
|--------|--------|---------|
| `ma_` | `math.kbs` | `ma_clamp(x, 0, 255)` |
| `tu_` | `turtle.kbs` | `call tu_forward(100)` |
| `tk_` | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

Il motivo è che un modulo incluso non ha uno spazio dei nomi proprio. Il suo testo viene incollato nel programma, quindi le sue routine e le tue vivono tutte in **un'unica lista condivisa di nomi** — e in BASIC-256 quella lista contiene anche le tue variabili, perché una funzione e una variabile non possono avere lo stesso nome. Senza un prefisso, ogni routine che un modulo aggiunge ti porta via un nome:

- un programma che includesse un modulo che definisce `max` non potrebbe scrivere il proprio `max`, né usare `max` come variabile;
- due moduli che volessero entrambi una routine `help` o `reset` non potrebbero mai essere inclusi nello stesso programma;
- ogni nuovo modulo fornito con BASIC-256 rischierebbe di rompere programmi che già usano uno dei suoi nomi.

Un prefisso risolve tutte e tre le cose insieme. Nomi come `ma_max` o `tu_reset` difficilmente compaiono in un programma per caso, i moduli non possono scontrarsi tra loro, e si possono aggiungere moduli nuovi in futuro — ciascuno con le sue due lettere — senza toccare i nomi di quelli vecchi. Rende anche il programma più facile da leggere: `ma_lerp` ti dice a colpo d'occhio che la routine non fa parte del linguaggio, e da quale `include` viene.

Se scrivi moduli tuoi, segui la stessa regola: scegli un prefisso breve che nessun modulo fornito usa, e mettilo davanti a ogni routine e a ogni variabile globale che il modulo definisce.

### Chiedere a un modulo che cosa contiene

Ogni modulo fornito ha una routine di aiuto che stampa il suo contenuto nella [finestra di testo](./textoutputwindow.md):

    include "math.kbs"
    call ma_help()

| Modulo | Routine di aiuto |
|--------|--------------|
| `math.kbs` | `call ma_help()` |
| `turtle.kbs` | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### Il modulo math

`math.kbs` aggiunge funzioni matematiche comuni costruite sopra quelle del linguaggio ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) e le altre). Includendolo, tutte le sue funzioni diventano disponibili:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- lunghezza dell'ipotenusa
    print ma_clamp(15, 0, 10)       # 10  -- limita a un intervallo
    print ma_randint(1, 6)          # un lancio di dado casuale, da 1 a 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- riscala da 0..10 a 0..100

**Funzioni per gli array**

| Funzione | Scopo |
|-----------------------------|-----------------------------------------------|
| `ma_sumarr(a)` | somma di tutti gli elementi dell'array *a* |
| `ma_avgarr(a)` | media aritmetica dell'array *a* |
| `ma_minarr(a)` | elemento più piccolo dell'array *a* |
| `ma_maxarr(a)` | elemento più grande dell'array *a* |

**Funzioni per valori singoli**

| Funzione | Scopo |
|-----------------------------|-----------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | il più piccolo / il più grande di due valori |
| `ma_hypot(a, b)` | lunghezza dell'ipotenusa, `sqrt(a*a + b*b)` |
| `ma_dist(x1, y1, x2, y2)` | distanza tra i punti (*x1*, *y1*) e (*x2*, *y2*) |
| `ma_clamp(x, lo, hi)` | *x* limitato all'intervallo *lo* .. *hi* |
| `ma_wrap(x, lo, hi)` | *x* riportato ciclicamente in *lo* <= *x* < *hi*, per esempio `ma_wrap(angle, 0, 2 * pi)` |
| `ma_lerp(a, b, t)` | interpolazione lineare: *a* per *t* = 0, *b* per *t* = 1 |
| `ma_map(x, a1, a2, b1, b2)` | *x* riscalato dall'intervallo *a1* .. *a2* a *b1* .. *b2* |
| `ma_sign(x)` | -1, 0 o 1 a seconda che *x* sia negativo, zero o positivo |
| `ma_fmod(a, b)` | resto decimale di *a* / *b*; mantiene la frazione e ha il segno di *a* |
| `ma_cbrt(x)` | radice cubica, definita anche per *x* negativo |
| `ma_atan2(y, x)` | angolo del punto (*x*, *y*) in radianti, da poco sopra -pi a pi — nota l'ordine (*y*, *x*) |

**Numeri casuali**

| Funzione | Scopo |
|-----------------------------|-----------------------------------------------|
| `ma_randint(lo, hi)` | intero casuale da *lo* a *hi* compresi |
| `ma_gaussian(mean, sd)` | numero casuale con distribuzione normale, con la media e la deviazione standard indicate |

### Il modulo turtle

`turtle.kbs` aggiunge una tartaruga: una penna immaginaria che guidi con istruzioni come *vai avanti* e *gira a destra*, invece di calcolare coordinate.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

I suoi comandi iniziano tutti con `tu_`. Vedi [Grafica della tartaruga](./turtle.md) per l'elenco completo.

### Il modulo toolkit

`toolkit.kbs` disegna nella finestra grafica elementi di interfaccia in stile classico — pulsanti, caselle di controllo, pulsanti di opzione, cursori, caselle numeriche, schede, riquadri di gruppo, campi di disegno e campi di testo su una riga — ciascuno con una funzione di verifica che dice al programma se un clic del mouse è caduto su di esso.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Click me", 0)

Le sue routine iniziano tutte con `tk_`. Vedi [Toolkit per interfacce grafiche](./toolkit.md) per l'elenco completo e un esempio svolto.

### Programmi scritti per la 2.3.0

In BASIC-256 2.3.0 le routine dei moduli non avevano prefisso (`clamp`, `hypot`, `randint`) o ne avevano uno di una sola lettera (`t_forward`, `t_right`). Un programma scritto per quella versione si ferma con un errore al primo nome vecchio che chiama. Per aggiornarlo, metti `ma_` davanti ai nomi di math e cambia `t_` in `tu_` per la tartaruga. Due nomi di math sono cambiati oltre al prefisso: `remap` è ora `ma_map`, e `fround` non c'è più — la funzione [Round](./round.md) del linguaggio fa lo stesso lavoro, `round(x, 2)`.

### Vedi anche

[Grafica della tartaruga](./turtle.md), [Toolkit per interfacce grafiche](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Program Syntax](./programsyntax.md)

### Disponibilità

BASIC-256 2.0 e successivi. La libreria di moduli fornita fa parte del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256). I prefissi dei moduli, le routine di aiuto e `toolkit.kbs` sono stati aggiunti in BASIC-256 2.3.1.
