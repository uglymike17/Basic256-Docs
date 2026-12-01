---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (Funktion)

### Format

**freefile**\
**freefile** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

In BASIC256 können mehrere Dateien gleichzeitig geöffnet sein. Die Funktion **freefile** gibt eine freie [offene_Dateinummer](./integerexpressions.md) zurück, die du in deinem nächsten [Open](./open.md) oder [Openb](./open.md) verwenden kannst. Wird eine Datei geschlossen, gibt **freefile** diese [offene_Dateinummer](./integerexpressions.md) wieder in die Liste der verfügbaren Dateinummern zurück und kann sie erneut vergeben.

### Beispiel

    # eine Binärdatei in eine andere kopieren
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

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.17 | Neu in dieser Version |
