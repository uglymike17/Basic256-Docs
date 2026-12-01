---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (Anweisung)

### Format

**writeline** [Zeichenketten_Ausdruck](./stringexpressions.md)\
**writeline** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**writeline** [offene_Dateinummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md)\
**writeline** ( [offene_Dateinummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Schreibt den [Zeichenketten_Ausdruck](./stringexpressions.md) mit einem Zeilenende an der Stelle des Dateizeigers in eine offene Datei und setzt den Zeiger direkt hinter das Geschriebene. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

[Open](./open.md) setzt den Dateizeiger an den Anfang der Datei; das Schreiben in eine Datei, die schon Text enthält, überschreibt diesen also von vorn. Um Zeilen hinter dem vorhandenen Text anzufügen, setze den Zeiger zuerst mit **seek size** ans Ende (siehe [Seek](./seek.md) und [Size](./size.md)). Um den alten Text zu verwerfen und neu anzufangen, nimm [Reset](./reset.md).

Bei einer mit [Open](./open.md) geöffneten Datei ist das Zeilenende das des Betriebssystems: unter Windows zwei Zeichen, Wagenrücklauf und Zeilenvorschub, anderswo ein einzelner Zeilenvorschub.

### Beispiel

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # ohne dieses seek würde writeline "apples" überschreiben
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

gibt aus

    apples
    bread
    cheese

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 0.9.4 | Neu in dieser Version |
