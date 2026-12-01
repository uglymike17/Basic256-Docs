---
title: "Write"
sidebar_label: "Write"
---

## Write (Anweisung)

### Format

**write** [Zeichenketten_Ausdruck](./stringexpressions.md)\
**write** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**write** [offene_Dateinummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md)\
**write** ( [offene_Dateinummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Schreibt den [Zeichenketten_Ausdruck](./stringexpressions.md) an der Stelle des Dateizeigers in eine offene Datei und setzt den Zeiger direkt hinter das Geschriebene. Es wird kein Zeilenende und kein Leerzeichen angehängt, ein folgendes **write** schreibt also in derselben Zeile weiter; mit [Writeline](./writeline.md) beendest du eine Zeile. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

[Open](./open.md) setzt den Dateizeiger an den Anfang der Datei; das Schreiben in eine Datei, die schon Text enthält, überschreibt diesen also von vorn. Nimm vorher **seek size**, um ans Ende anzuhängen (siehe [Seek](./seek.md) und [Size](./size.md)), oder [Reset](./reset.md), um die Datei zu leeren.

### Beispiel

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

gibt aus

    Ann 18 Bob 25

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|     |     |
|-----|-----|
|     |     |
