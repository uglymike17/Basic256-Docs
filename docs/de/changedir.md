---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (Anweisung)

### Format

**changedir** [Zeichenketten_Ausdruck](./stringexpressions.md)\
**changedir** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Wechselt das aktuelle Arbeitsverzeichnis zu dem im [Ausdruck](./expressions.md) angegebenen Pfad. Auf allen Systemen (auch unter Windows) werden die Ordner in einem vollständigen Pfad durch einen Schrägstrich (/) getrennt.

### Berechtigungen

Changedir selbst wird nicht geprüft, und es erweitert **nicht**, was ein Programm
benutzen darf. Der Ordner, in dem ein Programm lesen und schreiben darf, wird beim
Start des Programms festgelegt und folgt dem Arbeitsverzeichnis nicht. Nach einem
`changedir` aus dem eigenen Ordner des Programms heraus wird ein einfacher Dateiname
im neuen Arbeitsverzeichnis gesucht, und für seine Benutzung wird – wie bei jeder
anderen Datei außerhalb des Programmordners – der Benutzer um Erlaubnis gefragt.
Siehe [Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6r | Neu in dieser Version |
