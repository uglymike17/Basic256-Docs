---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Opdracht)

### Formaat

**throwerror** *int_expr*\
**throwerror** ( *int_expr* )

### Beschrijving

Laat een fout gebeuren tijdens de uitvoering, met het opgegeven nummer. Die fout wordt behandeld zoals elke andere fout: je kan ze opvangen met [Try / Catch / EndTry](./try.md) of een [OnError](./onerror.md)-val, en zonder zo'n val stopt het programma. Gebeurt het binnen een [Subroutine](./subroutine.md) of [Function](./function.md), dan springt het programma er meteen uit naar de catch.

Gebruik een nummer dat BASIC-256 zelf niet gebruikt (zie [Foutcodes](./errorcodes.md)), bijvoorbeeld 1000 of meer: [LastErrorMessage](./lasterrormessage.md) geeft dan "User thrown error number" terug. Een nummer dat BASIC-256 al gebruikt, krijgt de melding van die fout.

### Voorbeeld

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
       print "snelheid ingesteld op " + s
    end subroutine

toont

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

Met een [OnError](./onerror.md)-val:

    onerror errortrap
    print "voor de fout"
    throwerror 99
    print "na de fout"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

toont

    before error
    error 99 happened
    after error

### Zie ook

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.6.75 | Nieuw in deze versie |
