---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Istruzione)

### Formato

**locate** [colonna](./integerexpressions.md), [riga](./integerexpressions.md)\
**locate** ( [colonna](./integerexpressions.md), [riga](./integerexpressions.md) )

### Descrizione

Sposta il cursore di testo nella finestra di testo, così il prossimo [Print](./print.md) mette i suoi caratteri dove dici tu invece che in fondo a ciò che c'è già.

Colonne e righe si contano **da zero**, nello stesso verso della finestra grafica: **locate** 0, 0 è l'angolo in alto a sinistra, il primo numero è in orizzontale e il secondo in verticale.

Ciò che viene stampato dopo un **locate** *sostituisce* i caratteri su cui cade invece di spingerli avanti. È questo che permette a un programma di riscrivere sempre lo stesso punto — un punteggio, un orologio, un contatore — senza dover ridisegnare tutto quello che c'è attorno:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

Le righe e le colonne che non esistono ancora vengono riempite di spazi, quindi **locate** arriva sempre dove gli è stato chiesto, anche in una finestra vuota. In una finestra fissata da [TextScreen](./textscreen.md) non c'è niente da riempire e nessuno spazio in cui crescere, quindi una colonna o una riga fuori dallo schermo viene spostata alla più vicina che ci sta.

[Print](./print.md) da solo non cambia. Con il cursore alla fine del testo, che è dove [Print](./print.md) lo lascia, non c'è nulla da sostituire e nulla da notare.

[TextCol](./textcol.md) e [TextRow](./textrow.md) rileggono la posizione.

:::note
Nella normale finestra di testo una colonna è un *carattere* e non una distanza fissa nella finestra, quindi un riquadro disegnato con **locate**, o colonne di cifre allineate con esso, vengono dritti solo con un carattere a larghezza fissa — per esempio [TextFont](./textfont.md) "Courier New". Usa [TextScreen](./textscreen.md) se vuoi che una colonna sia una colonna qualunque sia il carattere.
:::

### Esempio

    textfont "Courier New", 12
    cls

    # un riquadro disegnato spostando il cursore, non riempiendo stringhe
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hello there";

    locate 0, 9
    print "the box was drawn by position alone"

### Vedi anche

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
