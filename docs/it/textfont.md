---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Istruzione)

### Formato

**textfont** [nome_carattere](./stringexpressions.md)\
**textfont** [nome_carattere](./stringexpressions.md), [dimensione_in_punti](./floatexpressions.md)\
**textfont** [nome_carattere](./stringexpressions.md), [dimensione_in_punti](./floatexpressions.md), [spessore](./floatexpressions.md)\
**textfont** [nome_carattere](./stringexpressions.md), [dimensione_in_punti](./floatexpressions.md), [spessore](./floatexpressions.md), [corsivo](./booleanexpressions.md)

Ognuna delle forme qui sopra si può scrivere anche con gli argomenti tra parentesi.

### Descrizione

Imposta il carattere con cui [Print](./print.md) scrive nella finestra di testo. Gli argomenti sono gli stessi dell'istruzione grafica [Font](./font.md).

La dimensione è in punti (1/72"). Lo spessore va da 1 a 100 — sottile è circa 25, normale 50 e grassetto 75. Il quarto argomento è vero per il corsivo. Gli argomenti omessi mantengono i valori normali.

**textfont ""** — un nome vuoto — torna al carattere scelto nelle Preferenze, che è quello con cui parte la finestra.

[Cls](./cls.md) mantiene il carattere, e il carattere torna a quello delle Preferenze all'avvio di un programma.

:::warning
**textfont "monospace" non funziona su Windows.** I nomi di famiglia generici lì non vengono risolti e viene restituito invece un carattere *proporzionale*, quindi `iiii` e `MMMM` escono di larghezze diverse e nulla si allinea. Chiedi una famiglia vera per nome: **"Courier New"** è presente su Windows e macOS e su Linux corrisponde a un carattere a larghezza fissa.
:::

:::note
Nella normale finestra di testo una colonna è un *carattere*, quindi allineare colonne o disegnare un riquadro con [Locate](./locate.md) richiede un carattere a larghezza fissa. [TextScreen](./textscreen.md) elimina del tutto il problema — su uno schermo fisso i caratteri sono disposti su una griglia qualunque carattere sia scelto, e **textfont** imposta allora solo la famiglia, lo spessore e l'inclinazione; la dimensione indicata viene ignorata, perché c'è una sola dimensione che ci sta.
:::

### Esempio

    textfont "Courier New", 12
    print "fixed width, so these line up:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "bold serif at 16 point"

    textfont "Courier New", 12, 50, true
    print "italic again"

    textfont ""
    print "and back to the font set in Preferences"

### Vedi anche

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3 | Nuovo in questa versione |
