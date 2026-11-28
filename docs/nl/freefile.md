---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Functie)

### Formaat

**freefile**\
**freefile** ( )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Met BASIC256 kan je meerdere bestanden tegelijk openen. De functie **freefile** geeft een vrij [open_bestandsnummer](./integerexpressions.md) terug dat je bij je volgende [Open](./open.md) of [Openb](./open.md) kan gebruiken. Zodra een bestand gesloten is, zet **freefile** dat [open_bestandsnummer](./integerexpressions.md) terug in de lijst van vrije bestandsnummers en kan het opnieuw uitgeven.

### Voorbeeld

    # kopieer een binair bestand naar een ander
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
    print k + " bytes gekopieerd."

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.17 | Nieuw in deze versie |
