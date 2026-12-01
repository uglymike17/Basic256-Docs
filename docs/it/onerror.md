---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (Istruzione)

### Formato

**onerror** [etichetta](./labelprogramsyntax.md)\
**onerror** *nome_subroutine* **( )**

### Descrizione

Imposta una routine di gestione degli errori. Da quel momento, quando avviene un errore o un avviso di esecuzione, BASIC-256 esegue la routine invece di fermare il programma.

- **onerror** *etichetta* esegue il codice all'[etichetta](./labelprogramsyntax.md) come un [Gosub](./gosubreturn.md). Quel codice deve terminare con un [Return](./gosubreturn.md).
- **onerror** *nome_subroutine*() chiama la [Subroutine](./subroutine.md). Le parentesi sono necessarie: senza, il nome viene preso come etichetta. La subroutine non può avere parametri.

Quando la routine è terminata, il programma prosegue nell'istruzione che ha avuto l'errore. L'operazione fallita dà un valore vuoto: 0 in un calcolo, una stringa vuota in una stringa. Dentro la routine, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) e [LastErrorExtra](./lasterrorextra.md) ti dicono che cosa è andato storto.

Le routine di gestione sono tenute in una pila, quindi quella attiva è l'ultima definita che non è stata rimossa con [OffError](./offerror.md). Un errore dentro un [Try / Catch / End Try](./try.md) va al suo catch, non alla routine.

Se la routine stessa provoca un errore, viene chiamata di nuovo per quell'errore, e ancora: il programma non si ferma da solo. Mantieni la routine semplice.

### Esempio

    # intercetta gli errori con un'etichetta
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # disattiva la gestione, e fermati al prossimo errore (il comportamento predefinito)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

visualizzerà

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

Lo stesso con una subroutine:

    # intercetta gli errori con una subroutine
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

visualizzerà

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

Vedi un altro esempio d'uso nella pagina [ThrowError](./throwerror.md).

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6z | Nuovo in questa versione |
