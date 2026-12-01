---
title: "Write"
sidebar_label: "Write"
---

## Write (Istruzione)

### Formato

**write** [espressione_stringa](./stringexpressions.md)\
**write** ( [espressione_stringa](./stringexpressions.md) )\
**write** [numero_file_aperto](./integerexpressions.md), [espressione_stringa](./stringexpressions.md)\
**write** ( [numero_file_aperto](./integerexpressions.md), [espressione_stringa](./stringexpressions.md) )

### Descrizione

Scrive l'[espressione_stringa](./stringexpressions.md) in un file aperto, nel punto in cui si trova il puntatore del file, e sposta il puntatore subito dopo ciò che è stato scritto. Non viene aggiunto né un fine riga né uno spazio, quindi un **write** successivo continua sulla stessa riga; usa [Writeline](./writeline.md) per chiudere una riga. Se il numero di file non è indicato, viene usato il numero di file zero (0).

[Open](./open.md) mette il puntatore del file all'inizio del file, quindi scrivere in un file che contiene già del testo lo sovrascrive dall'inizio. Usa prima **seek size** per aggiungere in fondo (vedi [Seek](./seek.md) e [Size](./size.md)), oppure [Reset](./reset.md) per svuotare il file.

### Esempio

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

visualizzerà

    Ann 18 Bob 25

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|     |     |
|-----|-----|
|     |     |
