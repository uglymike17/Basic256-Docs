---
title: "Open"
sidebar_label: "Open"
---

## Open und Openb (Anweisung)

### Format

**open** [Dateiname](./stringexpressions.md)\
**open**([Dateiname](./stringexpressions.md))\
**open** [offene_Dateinummer](./integerexpressions.md), [Dateiname](./stringexpressions.md)\
**open**([offene_Dateinummer](./integerexpressions.md), [Dateiname](./stringexpressions.md))\
**openb** [Dateiname](./stringexpressions.md)\
**openb**([Dateiname](./stringexpressions.md))\
**openb** [offene_Dateinummer](./integerexpressions.md), [Dateiname](./stringexpressions.md)\
**openb**([offene_Dateinummer](./integerexpressions.md), [Dateiname](./stringexpressions.md))

### Beschreibung

Öffnet eine Datei zum Lesen und Schreiben. Der [Dateiname](./stringexpressions.md) wird als Zeichenkette angegeben und kann ein absoluter oder relativer Pfad sein. Wird keine Dateinummer angegeben, wird die Dateinummer null (0) verwendet.\
Openb öffnet die Datei in einem „binärsicheren“ Modus. Diese Art des Öffnens empfiehlt sich für Dateien, bei denen die Anweisungen [Readbyte](./readbyte.md) und [Writebyte](./writebyte.md) für die Ein- und Ausgabe verwendet werden.

### Hinweis

In BASIC256 können bis zu 8 Dateien gleichzeitig geöffnet sein. Die Dateien sind von 0 bis 7 nummeriert. Wird eine Datei unter einer Nummer geöffnet, unter der schon eine andere offen ist, wird die offene Datei geschlossen.

### Berechtigungen

Die Datei, die geöffnet wird, wird geprüft. Eine Datei im eigenen Ordner des
Programms oder darunter wird ohne Rückfrage geöffnet; bei einer Datei an anderer
Stelle auf dem Computer wird der Benutzer um Erlaubnis gefragt, und lehnt er ab,
scheitert die Anweisung mit `ERROR_PERMISSION`. Die Entscheidung fällt hier und
nur einmal – die Anweisungen, die danach aus der offenen Datei lesen oder in sie
schreiben, werden nicht erneut geprüft. Ein Pfad, der von
[OpenFileDialog oder SaveFileDialog](./opensavefiledialog.md) zurückkam, wurde
vom Benutzer gewählt und wird ohne weitere Rückfrage geöffnet. Siehe
[Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|       |                                      |
|-------|--------------------------------------|
| 0.9.? | openb zum Öffnen von Binärdateien hinzugefügt |
