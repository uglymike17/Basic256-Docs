---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Funzione)

### Formato

**freefile**\
**freefile** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

BASIC256 permette di avere più file aperti contemporaneamente. La funzione **freefile** restituisce un [numero_file_aperto](./integerexpressions.md) libero che puoi usare nel prossimo [Open](./open.md) o [Openb](./open.md). Quando un file viene chiuso, **freefile** rimette quel [numero_file_aperto](./integerexpressions.md) nell'elenco dei numeri di file disponibili e può riassegnarlo.

### Esempio

    # copia un file binario in un altro
    k = 0
    source = freefile
    openb source,"file.pdf"
    dest = freefile
    openb dest,"file_copy.pdf"
    reset dest
    while not eof(source)
       writebyte dest, readbyte(source)
       k++
    end while
    close dest
    close source
    print k + " bytes copied."

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.17 | Nuovo in questa versione |
