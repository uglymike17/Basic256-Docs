---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Anweisung)

### Format

**throwerror** *Ganzzahl_Ausdruck*\
**throwerror** ( *Ganzzahl_Ausdruck* )

### Beschreibung

Löst einen Laufzeitfehler mit der angegebenen Nummer aus. Er wird wie jeder andere Fehler behandelt: Er lässt sich mit [Try / Catch / EndTry](./try.md) oder einer [OnError](./onerror.md)-Fehlerbehandlung abfangen, und ohne diese hält das Programm an. Wird er innerhalb einer [Subroutine](./subroutine.md) oder [Function](./function.md) ausgelöst, springt er direkt aus ihr heraus zum catch.

Nimm eine Nummer, die BASIC-256 selbst nicht verwendet (siehe [Fehlercodes](./errorcodes.md)), zum Beispiel 1000 oder mehr: [LastErrorMessage](./lasterrormessage.md) gibt dann „User thrown error number“ zurück. Eine Nummer, die BASIC-256 schon verwendet, bekommt die Meldung dieses Fehlers.

### Beispiel

    for speed = 50 to 150 step 50
       try
          call setspeed(speed)
       catch
          print "error " + lasterror + ": " + lasterrormessage
       end try
    next speed
    end

    subroutine setspeed(s)
       if s > 100 then throwerror 1001
       print "speed set to " + s
    end subroutine

zeigt

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

Mit einer [OnError](./onerror.md)-Fehlerbehandlung:

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

zeigt

    before error
    error 99 happened
    after error

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.75 | Neu in dieser Version |
