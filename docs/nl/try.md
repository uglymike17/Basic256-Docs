---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Opdracht)

### Formaat

**try**\
(tab)[opdracht(en)](./programsyntax.md)\
**catch**\
(tab)[opdracht(en)](./programsyntax.md)\
**end try**

### Beschrijving

Voert de [opdracht(en)](./programsyntax.md) in het try-deel uit. Gebeurt er een fout of een waarschuwing tijdens het uitvoeren, dan wordt de rest van het try-deel overgeslagen en springt het programma naar de code in het catch-deel. Gaat alles goed, dan wordt het catch-deel overgeslagen. In beide gevallen gaat het programma verder na **end try**, dat je ook als **endtry** mag schrijven.

- Fouten in een [Subroutine](./subroutine.md) of [Function](./function.md) die vanuit het try-deel aangeroepen wordt, worden ook opgevangen.
- Een try mag binnen een andere try staan. Een fout in het catch-deel van de binnenste gaat naar de catch van de buitenste.
- Een try gaat voor op een [OnError](./onerror.md)-val: een fout binnen een try gaat naar zijn catch.

In het catch-deel vertellen [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) en [LastErrorMessage](./lasterrormessage.md) welke fout het was.

### Voorbeeld

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "deling door nul"
       end try
    next t

toont

    9/-1= -9.0
    division by zero
    9/1= 9.0

### Zie ook

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 1.0.0.2 | Nieuw in deze versie |
