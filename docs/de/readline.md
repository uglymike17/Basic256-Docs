---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (Funktion)

### Format

**readline**\
**readline** ( )\
**readline** ( [offene_Dateinummer](./integerexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Liest die nächste Zeile aus einer offenen Datei und gibt sie zurück, **einschließlich des Zeilenendes**, das sie abschließt. Am Ende der Datei wird die leere Zeichenkette zurückgegeben; mit [Eof](./eof.md) findest du heraus, wann alles gelesen ist. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.

Bei einer mit [Open](./open.md) geöffneten Datei wird das Zeilenende als einzelner Zeilenvorschub, chr(10), zurückgegeben, egal welche Zeilenenden die Datei verwendet. Eine mit [Openb](./open.md) geöffnete Datei liefert das Zeilenende genau so, wie es gespeichert ist; eine Zeile aus einer Windows-Datei endet also mit chr(13) + chr(10). Die letzte Zeile einer Datei hat kein Zeilenende, wenn die Datei nicht mit einem endet.

Gibst du die Zeile unverändert aus, erscheint danach eine leere Zeile. Um nur den Text zu bekommen, entferne das Zeilenende mit [Rtrim](./rtrim.md), das auch Leerzeichen am Zeilenende entfernt, oder mit [Replace](./replace.md).

### Beispiel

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

gibt aus

    4 10 3
    [one]

Die erste Zeile ist „one“ mit ihrem Zeilenende, vier Zeichen; die zweite hat kein Zeilenende, weil die Datei nicht mit einem endet.

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|     |     |
|-----|-----|
|     |     |
