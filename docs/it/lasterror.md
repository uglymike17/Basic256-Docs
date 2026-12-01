---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (Funzione)

### Formato

**lasterror**\
**lasterror** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce il numero dell'ultimo errore o avviso di esecuzione intercettato con [Try / Catch / EndTry](./try.md) o [OnError](./onerror.md). Mantiene quel valore fino all'errore successivo, anche dopo che il catch o la routine di gestione sono terminati. Prima di qualunque errore restituisce 0.

Gli avvisi hanno numeri da 65536 in su. I numeri sono elencati nella pagina [Codici di errore](./errorcodes.md), e quasi tutti hanno una costante, quindi un programma può verificare per esempio `lasterror = error_divzero`.

### Esempio

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

visualizzerà

    0
    caught
    50 on line 3: Division by zero

Vedi altri esempi d'uso nelle pagine [OnError](./onerror.md) e [ThrowError](./throwerror.md).

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6z | Nuovo in questa versione |
