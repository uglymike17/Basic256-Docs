---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Istruzione)

### Formato

**throwerror** *espressione_intera*\
**throwerror** ( *espressione_intera* )

### Descrizione

Provoca un errore di esecuzione con il numero indicato. Viene gestito come qualunque altro errore: si può intercettare con [Try / Catch / EndTry](./try.md) o con una routine [OnError](./onerror.md), e senza di esse il programma si ferma. Lanciato da dentro una [Subroutine](./subroutine.md) o una [Function](./function.md), ne esce subito fino al catch.

Usa un numero che BASIC-256 stesso non usa (vedi [Codici di errore](./errorcodes.md)), per esempio 1000 o più: [LastErrorMessage](./lasterrormessage.md) restituisce allora "User thrown error number". Un numero che BASIC-256 usa già riceve il messaggio di quell'errore.

### Esempio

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

visualizzerà

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

Con una routine [OnError](./onerror.md):

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

visualizzerà

    before error
    error 99 happened
    after error

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.75 | Nuovo in questa versione |
