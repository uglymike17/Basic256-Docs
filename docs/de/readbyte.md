---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Funktion)

### Format

**readbyte**\
**readbyte** ( )\
**readbyte** ( [offene_Dateinummer](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Liest das nächste Byte (8 Bit) aus einer offenen Datei und gibt es als Zahl von 0 bis 255 zurück. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.\
Die Datei sollte mit der Anweisung [Openb](./open.md) geöffnet werden, damit keine ASCII-Umwandlung von CR/LF stattfindet.\
Liest du von einer seriellen Schnittstelle, die mit [OpenSerial](./openserial.md) geöffnet wurde, findet keine Umwandlung statt. Außerdem wird -1 zurückgegeben, wenn im Empfangspuffer keine Daten waren.

### Beispiel

    cls
    f$ = "binary.dat"

    print "new file"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "open and read"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "position to 10 and read"
    seek 10
    while not eof
       print readbyte()+" ";
    end while
    print

    close

    end

    function r()
       r = int(rand*256)
    end function

zeigt etwa

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|         |                                          |
|---------|------------------------------------------|
| 1.1.4.0 | Serielle Schnittstelle hinzugefügt       |
