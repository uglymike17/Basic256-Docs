---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Istruzione)

### Formato

**textscreen** [colonne](./integerexpressions.md), [righe](./integerexpressions.md)\
**textscreen** ( [colonne](./integerexpressions.md), [righe](./integerexpressions.md) )\
**textscreen** [colonne](./integerexpressions.md), [righe](./integerexpressions.md), [quadrate](./integerexpressions.md)\
**textscreen** ( [colonne](./integerexpressions.md), [righe](./integerexpressions.md), [quadrate](./integerexpressions.md) )\
**textscreen**

### Descrizione

Trasforma la finestra di testo in uno schermo a caratteri fisso delle dimensioni che chiedi — il tipo di schermo su cui stampavano gli home computer degli anni Ottanta.

Prima vengono le colonne e poi le righe, nello stesso verso di [Locate](./locate.md) e della finestra grafica: prima in orizzontale, poi in verticale.

Su uno schermo fisso **una colonna è davvero una colonna**. I caratteri sono disposti su una griglia invece che secondo la larghezza delle lettere, quindi un riquadro disegnato con `+`, `-` e `|` si chiude, e le colonne di cifre si allineano una sotto l'altra, qualunque carattere sia impostato nell'editor. È l'unica cosa che [Locate](./locate.md) non può garantire nella finestra normale, ed è il motivo per cui lì bisogna chiedere a mano un carattere a larghezza fissa.

Lo schermo viene adattato alla finestra e centrato in essa, così le lettere crescono e si rimpiccioliscono quando la finestra viene ridimensionata e il programma non deve preoccuparsi di quanto sia grande. Le caselle dei caratteri mantengono la forma che dà loro il carattere comunque si trascini la finestra — così un cerchio resta un cerchio e un quadrato un quadrato, invece di essere stirati con la cornice — e ciò che avanza ai lati, o sopra e sotto, viene colorato come il resto dello schermo. [TextFont](./textfont.md) sceglie ancora famiglia, spessore e inclinazione, ma **la dimensione indicata viene ignorata** finché c'è uno schermo impostato — perché c'è una sola dimensione che ci sta.

### Caselle quadrate

Un terzo argomento chiede **caselle quadrate**: caselle alte quanto larghe. `true`, o qualunque valore diverso da zero, le attiva; `false` o nessun argomento le lascia spente, che è come parte uno schermo.

Senza di esso una casella ha la forma che le dà il carattere — larga un carattere e alta un'intera riga. Una riga deve contenere maiuscole, aste ascendenti e discendenti, quindi per un carattere da macchina da scrivere come Courier New la casella risulta quasi due volte più alta che larga, esattamente come in un terminale. Questo va bene per scrivere: le lettere di una parola stanno vicine e le righe sono comodamente distanziate.

Non va bene per *disegnare*. Un carattere usato come punto, mattone o pedina — `chr(9679)`, una lettera al posto di un pezzo, una cifra al posto di una tessera — è disegnato più o meno grande uguale in orizzontale e in verticale, quindi in una casella due volte più alta che larga le righe sembrano molto più distanti delle colonne. Con le caselle quadrate la spaziatura coincide: il carattere sotto è lontano quanto quello accanto, che era la disposizione delle macchine degli anni Ottanta, la cui casella era un quadrato di 8 per 8 pixel.

Il carattere non viene mai stirato per riempire una casella quadrata — deformerebbe le lettere, che è proprio ciò che la griglia sta attenta a non fare. Il carattere mantiene le sue proporzioni e viene centrato nel quadrato. Viene compresso solo se la famiglia è più larga della casella, così nessun glifo sborda nel quadrato accanto.

Le caselle quadrate di solito significano **caratteri più piccoli**, perché una casella quadrata è più larga di una casella di testo e ne stanno meno nella larghezza della finestra: è la larghezza, e non l'altezza, a decidere quanto possono essere grandi le lettere. Il testo su uno schermo quadrato sembra anche molto spaziato, dato che ogni lettera ha un quadrato tutto suo. Usale per scacchiere, griglie e disegni, e lasciale spente per tutto ciò che è fatto soprattutto di parole.

Stampare oltre l'ultima colonna continua all'inizio della riga successiva. Stampare oltre l'ultima riga fa scorrere lo schermo in su di una riga. Un carattere che riempie soltanto l'ultima casella dell'ultima riga non fa scorrere lo schermo da solo: lo schermo si sposta quando arriva il carattere *successivo*, così un programma che dipinge tutto lo schermo ha tutto lo schermo da mostrare.

:::warning
**Ciò che scorre fuori dall'alto è perso.** Uno schermo è uno schermo e non un rotolo — esattamente come sulle macchine che ricrea — quindi non c'è nulla a cui tornare indietro e nessuna cronologia conservata. Un programma che vuole tenere qualcosa in vista dovrebbe stamparlo dove non verrà coperto dallo scorrimento, o usare la finestra normale.
:::

**textscreen** da solo, senza argomenti, restituisce la normale finestra a scorrimento, con tutto ciò che era stato stampato prima del cambio ancora dentro. Uno schermo viene abbandonato anche all'avvio di un programma, quindi un programma non può mai lasciare al successivo una finestra della forma sbagliata.

Tutto ciò che già conosci funziona ancora e significa la stessa cosa: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) e [Print](./print.md), e Copia, Incolla e Stampa dalla barra degli strumenti.

Due cose sono utili da sapere sull'uso dello schermo a mano:

- Trascinare con il mouse seleziona testo da copiare, e **tenere premuto Alt mentre si trascina seleziona invece un rettangolo** — che è ciò che serve per estrarre un riquadro, o una colonna, da un disegno.
- **Il tasto Tab arriva al programma** invece di passare alla finestra successiva, così un programma può leggerlo con [Key](./key.md) e usarlo per spostarsi tra i campi di un modulo disegnato con [Locate](./locate.md).

[TextChar](./textchar.md) rilegge un carattere dallo schermo.

### Esempio

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # il riquadro si chiude perché una colonna è una colonna
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " columns really are columns ";

    # anche una famiglia proporzionale finisce sulla griglia
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "press a key to go back to the ordinary window";
    while key = 0
    end while

    textscreen

### Esempio -- caselle quadrate per una scacchiera

    # una scacchiera di pallini: con le caselle quadrate gli spazi coincidono nelle due direzioni
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # la stessa scacchiera senza l'indicatore mostra la differenza: le righe sono
    # molto più distanti delle colonne, perché una casella di testo è alta una riga

### Vedi anche

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
