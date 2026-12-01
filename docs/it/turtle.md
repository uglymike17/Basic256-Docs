---
title: "Grafica della tartaruga"
sidebar_label: "Grafica della tartaruga"
---

## Grafica della tartaruga

`turtle.kbs` è un [modulo](./modules.md) fornito con BASIC-256. Aggiunge una **tartaruga**: una penna immaginaria che guidi con istruzioni come *vai avanti* e *gira a destra*, invece di calcolare coordinate. Disegnare un quadrato diventa ripetere quattro volte un'istruzione invece di dare quattro coppie di estremi.

La includi in un programma con una sola riga:

    include "turtle.kbs"

Ogni comando che aggiunge inizia con `tu_`, così il vocabolario della tartaruga non si scontra mai con quello del linguaggio, del tuo programma o di un altro modulo (vedi [perché ogni nome ha un prefisso](./modules.md#why-every-name-has-a-prefix)). Poiché è un modulo e non fa parte del linguaggio, questi nomi esistono solo nei programmi che includono il file.

### Convenzioni

Gli angoli sono in **gradi**, misurati **in senso orario a partire dal nord**, come si è sempre fatto nella grafica della tartaruga:

|     |     |
|-----|-----|
| 0 | nord / su |
| 90 | est / destra |
| 180 | sud / giù |
| 270 | ovest / sinistra |

Le funzioni [Sin](./sin.md) e [Cos](./cos.md) del linguaggio usano i radianti, ma la tartaruga no — se hai già un angolo in radianti, convertilo con [Degrees](./degrees.md):

    call tu_right(degrees(a))

La tartaruga parte **al centro della finestra grafica, rivolta a nord, con la penna abbassata**. Nulla disegna la tartaruga stessa: lascia una scia, non è un cursore sullo schermo.

### Muovere la tartaruga

| Comando | Effetto |
|-------------------------|--------------------------------------------------|
| `call tu_forward(d)` | si sposta di *d* pixel nella direzione corrente |
| `call tu_backward(d)` | si sposta di *d* pixel nella direzione opposta a quella corrente |
| `call tu_goto(x, y)` | va al punto (*x*, *y*) |
| `call tu_home()` | torna al centro della finestra grafica |
| `call tu_reset()` | torna all'inizio: al centro, rivolta a nord, penna abbassata |

Ognuno di questi disegna una linea se la penna è abbassata, e si sposta senza disegnare se è alzata — tranne `tu_reset`, che non disegna mai.

`tu_backward` fa indietreggiare la tartaruga; non la fa girare, quindi la direzione resta la stessa. Allo stesso modo `tu_goto` porta la tartaruga al nuovo punto senza girarla verso di esso. `tu_home` ripristina solo la posizione, lasciando direzione e penna come sono; è `tu_reset` che rimette tutto a posto.

### Girare

| Comando | Effetto |
|-------------------------|--------------------------------------------------|
| `call tu_right(a)` | gira di *a* gradi in senso orario, senza muoversi |
| `call tu_left(a)` | gira di *a* gradi in senso antiorario, senza muoversi |
| `call tu_setheading(a)` | si rivolge a *a* gradi in senso orario dal nord |

`tu_right` e `tu_left` sono relativi — girano la tartaruga a partire da dove sta già puntando. `tu_setheading` è assoluto e ignora del tutto la direzione precedente.

### La penna

| Comando | Effetto |
|-------------------------|--------------------------------------------------|
| `call tu_pendown()` | da qui in poi la tartaruga lascia una scia |
| `call tu_penup()` | da qui in poi la tartaruga si muove senza disegnare |

Nel modulo sta solo *se* la penna disegna. *Con che cosa* disegna resta affidato alle istruzioni del linguaggio, che si applicano alle linee della tartaruga esattamente come a qualunque altra cosa: [Color](./color.md) imposta il colore della penna, [PenWidth](./penwidth.md) il suo spessore e [Clg](./clg.md) cancella la tela.

### Rileggere lo stato della tartaruga

| Funzione | Restituisce |
|-------------------------|--------------------------------------------------|
| `tu_x()` | la posizione x della tartaruga |
| `tu_y()` | la posizione y della tartaruga |
| `tu_getheading()` | la direzione in gradi, da 0 a poco meno di 360 |
| `tu_getpen()` | 1 se la penna è abbassata, 0 se è alzata |

Permettono a un programma di fare calcoli con la tartaruga, di mescolare il disegno della tartaruga con il normale disegno a coordinate, o di rimettere la tartaruga dove l'aveva trovata. Per mettere un cerchio dove si trova la tartaruga:

    circle tu_x(), tu_y(), 5

Sono anche ciò che rende possibili le figure ramificate: una routine che disegna un ramo può annotare la posizione e la direzione da cui è partita, e ripristinarle prima che inizi il ramo successivo.

### Aiuto

`call tu_help()` stampa nella finestra di testo un riassunto di tutti i comandi.

### Nomi brevi

| Nome breve | Uguale a |
|-------------------------|--------------------------------------------------|
| `tu_fw(d)` | `tu_forward(d)` |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)` | `tu_right(a)` |
| `tu_l(a)` | `tu_left(a)` |
| `tu_pd()` | `tu_pendown()` |
| `tu_pu()` | `tu_penup()` |

Si limitano a richiamare il nome lungo, quindi tutto ciò che vale per il nome lungo vale anche per quello breve. Nota che tolgono quei nomi al tuo programma: un programma che include `turtle.kbs` non può usare anche `tu_r` o `tu_l` come variabile.

### Esempio

Dodici quadrati, ciascuno girato un po' più del precedente:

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

disegna\
![Grafica della tartaruga](@site/static/img/wiki/turtle.png)

Il ciclo interno disegna un quadrato — avanti e gira, quattro volte, con una svolta di 360 / 4. Il ciclo esterno gira di 30 gradi tra un quadrato e l'altro, cioè 360 / 12. In tutto il programma non si calcola nessuna coordinata.

Un giro più lungo del modulo, con un albero ricorsivo, è fornito come `Examples/Turtle/turtle_demo.kbs`.

### Quando viene posizionata la tartaruga

La tartaruga viene posizionata al **primo comando `tu_` dato dal programma**, non quando il file viene incluso. Conta perché il punto di partenza è il centro della finestra grafica, e [GraphSize](./graphsize.md) di solito viene chiamato dopo l'include. Posizionare la tartaruga al primo uso significa che le due cose possono venire in qualunque ordine e la tartaruga parte comunque al centro della tela su cui disegni davvero.

Se ridimensioni la finestra grafica *dopo* che la tartaruga si è già mossa, chiama `tu_reset()` per ricentrarla sulla nuova dimensione.

### Note

In BASIC-256 la y dello schermo cresce **verso il basso**, come per [Line](./line.md) e tutte le altre istruzioni grafiche, quindi il nord è la direzione in cui y diminuisce. Il modulo ne tiene conto; i programmi che usano la tartaruga non devono farlo.

Lo stato della tartaruga è tenuto nelle variabili `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` e `tu_state_ready`. Sono [Global](./global.md), quindi evita questi cinque nomi in un programma che include il modulo, e cambiali solo con i comandi descritti sopra.

### Vedi anche

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Disponibilità

La libreria di moduli fornita fa parte del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256). `turtle.kbs` è stato aggiunto in BASIC-256 2.2. Nella 2.3.1 i suoi comandi sono stati rinominati da `t_` a `tu_` ed è stato aggiunto `tu_help`; i programmi scritti per una versione precedente hanno bisogno dei nuovi nomi.
