---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (Istruzione)

### Formato

**writeline** [espressione_stringa](./stringexpressions.md)\
**writeline** ( [espressione_stringa](./stringexpressions.md) )\
**writeline** [numero_file_aperto](./integerexpressions.md), [espressione_stringa](./stringexpressions.md)\
**writeline** ( [numero_file_aperto](./integerexpressions.md), [espressione_stringa](./stringexpressions.md) )

### Descrizione

Scrive l'[espressione_stringa](./stringexpressions.md) seguita da un fine riga in un file aperto, nel punto in cui si trova il puntatore del file, e sposta il puntatore subito dopo ciò che è stato scritto. Se il numero di file non è indicato, viene usato il numero di file zero (0).

[Open](./open.md) mette il puntatore del file all'inizio del file, quindi scrivere in un file che contiene già del testo lo sovrascrive dall'inizio. Per aggiungere righe dopo il testo che c'è già, porta prima il puntatore in fondo con **seek size** (vedi [Seek](./seek.md) e [Size](./size.md)). Per buttare via il vecchio testo e ricominciare, usa [Reset](./reset.md).

In un file aperto con [Open](./open.md) il fine riga è quello usato dal sistema operativo: su Windows sono due caratteri, un ritorno carrello e un avanzamento riga, altrove un singolo avanzamento riga.

### Esempio

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # senza questo seek, writeline scriverebbe sopra "apples"
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

visualizzerà

    apples
    bread
    cheese

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|       |                |
|-------|----------------|
| 0.9.4 | Nuovo in questa versione |
