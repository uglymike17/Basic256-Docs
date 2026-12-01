---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (Anweisung)

### Format

**onerror** [Sprungmarke](./labelprogramsyntax.md)\
**onerror** *Unterprogrammname* **( )**

### Beschreibung

Richtet eine Fehlerbehandlung ein. Tritt danach ein Laufzeitfehler oder eine Warnung auf, führt BASIC-256 die Fehlerbehandlung aus, statt das Programm anzuhalten.

- **onerror** *Sprungmarke* führt den Code an der [Sprungmarke](./labelprogramsyntax.md) wie ein [Gosub](./gosubreturn.md) aus. Dieser Code muss mit einem [Return](./gosubreturn.md) enden.
- **onerror** *Unterprogrammname*() ruft die [Subroutine](./subroutine.md) auf. Die Klammern sind nötig: Ohne sie wird der Name als Sprungmarke gelesen. Das Unterprogramm darf keine Parameter haben.

Ist die Fehlerbehandlung fertig, macht das Programm in der Anweisung weiter, in der der Fehler aufgetreten ist. Die gescheiterte Operation liefert einen leeren Wert: 0 in einer Rechnung, eine leere Zeichenkette bei Zeichenketten. Innerhalb der Fehlerbehandlung sagen dir [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) und [LastErrorExtra](./lasterrorextra.md), was schiefgegangen ist.

Fehlerbehandlungen werden in einem Stapel gehalten; aktiv ist also die zuletzt festgelegte, die noch nicht mit [OffError](./offerror.md) entfernt wurde. Ein Fehler innerhalb von [Try / Catch / End Try](./try.md) geht an dessen catch, nicht an die Fehlerbehandlung.

Verursacht die Fehlerbehandlung selbst einen Fehler, wird sie für diesen Fehler erneut aufgerufen, und wieder: Das Programm hält nicht von selbst an. Halte die Fehlerbehandlung einfach.

### Beispiel

    # Fehler mit einer Sprungmarke abfangen
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # Abfangen ausschalten und beim nächsten Fehler anhalten (die Voreinstellung)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

zeigt

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

Dasselbe mit einem Unterprogramm:

    # Fehler mit einem Unterprogramm abfangen
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

zeigt

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

Ein weiteres Anwendungsbeispiel findest du auf der Seite [ThrowError](./throwerror.md).

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.6z | Neu in dieser Version |
