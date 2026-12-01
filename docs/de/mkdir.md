---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Anweisung)

### Format

**mkdir** [Zeichenketten_Ausdruck](./stringexpressions.md)\
**mkdir** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Legt ein Verzeichnis (einen Ordner) im aktuellen Arbeitsverzeichnis an. Existiert das Verzeichnis schon, wird kein Fehler angezeigt.

### Berechtigungen

Der Ordner, der angelegt wird, wird geprüft. Ein Ordner innerhalb des eigenen
Ordners des Programms wird ohne Rückfrage angelegt; bei einem Ordner an anderer
Stelle auf dem Computer wird der Benutzer um Erlaubnis gefragt, und lehnt er ab,
scheitert die Anweisung mit `ERROR_PERMISSION`. Siehe
[Datei- und Ordnerberechtigungen](./filepermissions.md).

Es gibt keine passende Anweisung `rmdir`, um einen Ordner wieder zu entfernen;
verwende [System](./system.md).

### Siehe auch

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 2.0.0.12 | Neu in dieser Version |
