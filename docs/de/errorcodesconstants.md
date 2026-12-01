---
title: "Fehlercode-Konstanten"
sidebar_label: "Fehlercode-Konstanten"
---

## Fehlercode-Konstanten

Jede Fehler- und Warnungsnummer hat einen Namen, etwa ERROR_DIVZERO (50) oder WARNING_VARNOTASSIGNED (65549). Die meisten dieser Namen sind in BASIC-256 auch Konstanten, ein Programm kann [LastError](./lasterror.md) also mit einem Namen statt mit einer Nummer vergleichen. Wie alle Konstanten dürfen sie kleingeschrieben werden.

Die vollständige Liste der Nummern, Namen und Meldungen steht auf der Seite [Fehlercodes](./errorcodes.md). Die dort mit † markierten Namen haben nur eine Nummer, keine Konstante.

### Beispiel

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

zeigt

    division by zero
    50
    65549

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|         |                               |
|---------|-------------------------------|
| 2.0.0.0 | Zur Dokumentation hinzugefügt |
