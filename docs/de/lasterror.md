---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (Funktion)

### Format

**lasterror**\
**lasterror** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Nummer des letzten Laufzeitfehlers oder der letzten Warnung zurück, die mit [Try / Catch / EndTry](./try.md) oder [OnError](./onerror.md) abgefangen wurde. Der Wert bleibt bis zum nächsten Fehler erhalten, auch nachdem catch oder die Fehlerbehandlung fertig ist. Vor dem ersten Fehler wird 0 zurückgegeben.

Warnungen haben Nummern ab 65536. Die Nummern stehen auf der Seite [Fehlercodes](./errorcodes.md), und die meisten haben eine Konstante, sodass ein Programm zum Beispiel `lasterror = error_divzero` prüfen kann.

### Beispiel

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

zeigt

    0
    caught
    50 on line 3: Division by zero

Weitere Anwendungsbeispiele findest du auf den Seiten [OnError](./onerror.md) und [ThrowError](./throwerror.md).

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6z | Neu in dieser Version |
