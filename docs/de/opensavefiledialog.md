---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Funktion) und SaveFileDialog (Funktion)

### Format

**openfiledialog** ( [Eingabeaufforderung](./stringexpressions.md), [Pfad](./stringexpressions.md), [Filter](./stringexpressions.md) )\
**savefiledialog** ( [Eingabeaufforderung](./stringexpressions.md), [Pfad](./stringexpressions.md), [Filter](./stringexpressions.md) )\
gibt [Dateiname](./stringexpressions.md) zurück oder “”, wenn keine Datei ausgewählt wurde.

### Beschreibung

Zeigt einen Dialog des Systems an, in dem der Benutzer eine vorhandene Datei (Öffnen/Speichern) oder einen neuen Dateinamen (Speichern) auswählen kann. Die Funktion hat drei Parameter: 1) eine Meldung, die oben im Dialogfenster angezeigt wird, 2) den Pfad oder Dateinamen, bei dem sich der Dialog öffnet, und 3) eine Zeichenkette mit Filtern für bestimmte Dateitypen.

Ist der Pfad die leere Zeichenkette ’’, wird der aktuelle Ordner geöffnet. Filter werden im Format „Name (\*.ext \*.ext…)“ angegeben; sollen es mehrere sein, werden sie durch zwei Semikolons getrennt.

#### - Beispiel

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### Berechtigungen

Einen Pfad, den eine dieser Funktionen zurückgibt, hat der Benutzer selbst gewählt;
er kann danach ohne weitere Rückfrage geöffnet werden, auch wenn er außerhalb des
eigenen Ordners des Programms liegt. So arbeitet ein Programm sauber mit einer Datei
an anderer Stelle auf dem Computer. Siehe [Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Neu in Version

2.0.0.6
