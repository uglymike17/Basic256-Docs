---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (Funzione)

### Formato

**readline**\
**readline** ( )\
**readline** ( [numero_file_aperto](./integerexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Legge e restituisce la riga successiva di un file aperto, **compreso il fine riga** che la chiude. Alla fine del file restituisce la stringa vuota; usa [Eof](./eof.md) per sapere quando è stato letto tutto. Se il numero di file non è indicato, viene usato il numero di file zero (0).

In un file aperto con [Open](./open.md) il fine riga viene restituito come un singolo avanzamento riga, chr(10), qualunque siano i fine riga usati dal file. Un file aperto con [Openb](./open.md) restituisce il fine riga esattamente come è memorizzato, quindi una riga di un file Windows termina con chr(13) + chr(10). L'ultima riga di un file non ha fine riga se il file non ne termina con uno.

Stampare la riga così com'è mostra una riga vuota dopo di essa. Per avere solo il testo, togli il fine riga con [Rtrim](./rtrim.md), che toglie anche gli spazi alla fine della riga, oppure con [Replace](./replace.md).

### Esempio

    open "lines.txt"
    reset
    writeline "one"
    write "two"
    seek 0
    a = readline
    b = readline
    print length(a) + " " + asc(right(a, 1)) + " " + length(b)
    print "[" + rtrim(a) + "]"
    close

visualizzerà

    4 10 3
    [one]

La prima riga è "one" più il suo fine riga, quattro caratteri; la seconda non ha fine riga perché il file non termina con uno.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|     |     |
|-----|-----|
|     |     |
