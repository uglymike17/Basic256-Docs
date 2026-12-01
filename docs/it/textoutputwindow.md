---
title: "La finestra di testo"
sidebar_label: "La finestra di testo"
---

## La finestra di testo

La finestra di testo è il pannello in cui scrive [Print](./print.md) e in cui [Input](./input.md) fa le sue domande. Per gran parte della vita del linguaggio un programma poteva farci esattamente due cose: stampare in fondo e svuotarla con [Cls](./cls.md). La versione 2.3 dà al programma tutto il resto — dove finisce il testo nel pannello, di che colore è, con quale carattere è scritto e, se il programma lo chiede, uno schermo a caratteri fisso come quello su cui stampavano gli home computer degli anni Ottanta.

Otto parole nuove fanno tutto questo:

| Parola | Tipo | Che cosa fa |
|---------------------------------------|-----------|------------------------------------------------------------|
| [Locate](./locate.md) | istruzione | mette il cursore a una colonna e una riga |
| [TextCol](./textcol.md) | funzione | la colonna in cui scriverà il prossimo print |
| [TextRow](./textrow.md) | funzione | la riga in cui scriverà il prossimo print |
| [TextColor](./textcolor.md) | istruzione | il colore dei caratteri e della striscia dietro di loro |
| [TextBackground](./textbackground.md) | istruzione | il colore di tutta la finestra |
| [TextFont](./textfont.md) | istruzione | famiglia, dimensione, spessore e inclinazione |
| [TextScreen](./textscreen.md) | istruzione | trasforma la finestra in uno schermo a caratteri fisso |
| [TextChar](./textchar.md) | funzione | rilegge un carattere da quello schermo |

### Dove va il prossimo carattere

[Locate](./locate.md) sposta il cursore di testo, così il prossimo [Print](./print.md) mette i suoi caratteri dove dici tu invece che in fondo a ciò che c'è già. Colonne e righe si contano **da zero** e vanno nello stesso verso della finestra grafica: prima in orizzontale, poi in verticale, con 0, 0 in alto a sinistra.

Ciò che viene stampato dopo un **locate** *sostituisce* i caratteri su cui cade invece di spingerli avanti, ed è questo che permette a un programma di riscrivere sempre lo stesso punto — un punteggio, un orologio, un contatore — senza ridisegnare nulla di ciò che c'è attorno:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Le righe e le colonne che non esistono ancora vengono riempite di spazi, quindi **locate** arriva sempre dove gli è stato chiesto, anche in una finestra vuota. Un semplice [Print](./print.md) non cambia: lascia il cursore alla fine del testo, dove non c'è nulla da sostituire.

[TextCol](./textcol.md) e [TextRow](./textrow.md) rileggono la posizione, il che permette a un programma di annotare un punto, stampare altrove e tornarci:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

Entrambe riportano dove il *programma* sta per stampare, non dove potresti aver cliccato con il mouse, quindi `locate textcol, textrow` è un'istruzione che non fa assolutamente nulla. C'è una sottigliezza da sapere: ogni argomento di un [Print](./print.md) viene calcolato prima che qualcosa arrivi alla finestra, quindi **textcol** letto dentro un [Print](./print.md) riporta la posizione com'era *prima* che quel print iniziasse, non mentre avanza lungo la riga. Leggilo nella riga successiva se vuoi sapere dove è finita una riga.

### Colore

[TextColor](./textcolor.md) imposta il colore con cui scrive [Print](./print.md). Con due colori, il secondo viene dipinto **dietro i caratteri** — una striscia larga solo quanto il testo; con uno solo, qualunque striscia impostata prima viene tolta. [TextBackground](./textbackground.md) colora invece **tutta la finestra**, comprese le righe in cui non è stato stampato nulla, e il cursore di testo segue il colore del testo, così resta visibile su uno sfondo scuro. È la coppia che ricrea l'aspetto di una vecchia console:

    textcolor "white", "darkblue"     # una striscia blu solo dietro i caratteri
    textbackground "darkblue"         # tutta la finestra è blu

I colori si indicano esattamente come per l'istruzione grafica [Color](./color.md): una costante di colore, un valore ARGB intero, la funzione [Rgb](./rgb.md), un nome di colore SVG in una stringa, o una stringa di cifre esadecimali che inizia con "\#". Così `textcolor "yellow", "blue"` si legge come suona. Il testo già sullo schermo mantiene il colore con cui è stato scritto — queste istruzioni si applicano a ciò che viene stampato dopo, non a ciò che c'è già.

Ognuna delle due istruzioni scritta da sola, senza colore, restituisce quella parte della finestra al tema.

### Cancellare

[Cls](./cls.md) cancella il testo e **mantiene** i colori e il carattere, come ha sempre fatto una console, così un programma può cancellare lo schermo tutte le volte che vuole senza dover ridire che cosa desidera. Il cursore resta nell'angolo in alto a sinistra.

Tutto — colori, carattere e forma dello schermo — torna normale all'avvio di un programma, quindi un programma non può mai lasciare la finestra al successivo in uno stato in cui il testo è invisibile o la forma è sbagliata.

### Il carattere

[TextFont](./textfont.md) accetta gli stessi argomenti dell'istruzione grafica [Font](./font.md): un nome di famiglia, una dimensione in punti, uno spessore da 1 a 100 (sottile circa 25, normale 50, grassetto 75) e un indicatore per il corsivo. Gli argomenti omessi mantengono i valori normali, e `textfont ""` torna al carattere scelto nelle Preferenze.

:::warning
**textfont "monospace" non funziona su Windows.** I nomi di famiglia generici lì non vengono risolti e viene restituito invece un carattere *proporzionale*, quindi `iiii` e `MMMM` escono di larghezze diverse e nulla si allinea. Chiedi una famiglia vera per nome — **"Courier New"** è presente su Windows e macOS, e su Linux corrisponde a un carattere a larghezza fissa.
:::

Il carattere conta qui più di quanto sembri, perché nella finestra normale una colonna è un *carattere* e non una distanza fissa nella finestra. Un riquadro disegnato con [Locate](./locate.md), o colonne di cifre allineate con esso, vengono dritti solo con un carattere a larghezza fissa. Lo schermo fisso elimina del tutto il problema.

### Un vero schermo a caratteri

[TextScreen](./textscreen.md) trasforma la finestra in uno schermo fisso delle dimensioni richieste, prima le colonne e poi le righe:

    textscreen 40, 25

Su uno schermo fisso **una colonna è davvero una colonna**. I caratteri sono disposti su una griglia invece che secondo la larghezza delle lettere, quindi un riquadro disegnato con `+`, `-` e `|` si chiude, e le colonne di cifre si allineano una sotto l'altra, qualunque carattere sia impostato. Lo schermo viene adattato alla finestra e centrato in essa, così le lettere crescono e si rimpiccioliscono quando la finestra viene ridimensionata e il programma non deve preoccuparsi di quanto sia grande, mentre le caselle mantengono la forma che dà loro il carattere comunque si trascini la finestra — un terzo argomento, `textscreen 8, 8, true`, rende invece le caselle quadrate, che è ciò che serve per una scacchiera o un disegno fatto di caratteri; [TextFont](./textfont.md) sceglie ancora famiglia, spessore e inclinazione, ma la dimensione indicata viene ignorata, perché c'è una sola dimensione che ci sta.

Stampare oltre l'ultima colonna continua all'inizio della riga successiva, e stampare oltre l'ultima riga fa scorrere lo schermo in su di una riga. Un carattere che riempie soltanto l'ultima casella dell'ultima riga non fa scorrere lo schermo da solo — lo schermo si sposta quando arriva il carattere successivo.

:::warning
**Ciò che scorre fuori dall'alto è perso.** Uno schermo è uno schermo e non un rotolo — esattamente come sulle macchine che ricrea — quindi non c'è nulla a cui tornare indietro e nessuna cronologia conservata. Un programma che vuole tenere qualcosa in vista dovrebbe stamparlo dove non verrà coperto dallo scorrimento, o usare la finestra normale.
:::

Tutto il resto significa la stessa cosa su uno schermo fisso e nella finestra normale: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) e [Print](./print.md), e Copia, Incolla e Stampa dalla barra degli strumenti. Due cose sono utili da sapere sull'uso dello schermo a mano. **Tenere premuto Alt mentre si trascina** seleziona un rettangolo invece di un tratto di testo, che è ciò che serve per estrarre un riquadro, o una colonna, da un disegno. E **il tasto Tab arriva al programma** invece di passare alla finestra successiva, così un programma può leggerlo con [Key](./key.md) e usarlo per spostarsi tra i campi di un modulo disegnato con [Locate](./locate.md).

[TextChar](./textchar.md) rilegge un singolo carattere dallo schermo — `textchar(colonna, riga)`, contando da zero come tutto il resto qui. È la stessa idea di `SCREEN$` sullo ZX Spectrum, o della lettura della memoria video su un Commodore 64, ed è così che un gioco scopre che cosa c'è nella casella in cui sta per spostarsi. Una casella in cui non è stato stampato nulla contiene uno spazio. Torna una stringa vuota quando non c'è proprio nulla da leggere: fuori dallo schermo, nella normale finestra a scorrimento, che non ha caselle da leggere, o con `--silent`, che non ha alcuna finestra. Riporta lo schermo com'è *adesso*, quindi dopo uno scorrimento restituisce ciò che si è spostato nella casella invece di ciò che vi era stato stampato all'inizio.

**textscreen** scritto da solo restituisce la normale finestra a scorrimento, con tutto ciò che era stato stampato prima del cambio ancora dentro.

### Quale dei due usare

La finestra normale va bene per un output che cresce: trascrizioni, elenchi, risposte — tutto ciò che un lettore vorrà scorrere all'indietro. Lo schermo fisso va bene per tutto ciò che è *impaginato*: moduli, scacchiere, cruscotti, giochi, tabelle di cifre, dove una colonna deve essere una colonna e il programma preferisce sovrascrivere una casella piuttosto che aggiungere una riga.

### Esempio

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "BASIC-256 TERMINAL 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " columns really are columns ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "the square at 5,4 holds [" + textchar(5,4) + "]";
    locate 2, 10
    print "press a key for the ordinary window";
    while key = 0
    end while

    textscreen

### Vedi anche

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Disponibilità

Le istruzioni della finestra di testo fanno parte del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256) e sono state aggiunte in BASIC-256 2.3.
