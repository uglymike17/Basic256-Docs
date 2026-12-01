---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Istruzione)

### Formato

**try**\
(tab)[istruzione/i](./programsyntax.md)\
**catch**\
(tab)[istruzione/i](./programsyntax.md)\
**end try**

### Descrizione

Esegue le [istruzioni](./programsyntax.md) dentro il try. Se avviene un errore o un avviso di esecuzione, il resto della parte try viene saltato e il programma salta al codice nel catch. Se non va storto nulla, la parte catch viene saltata. In ogni caso il programma prosegue dopo **end try**, che si può scrivere anche **endtry**.

- Vengono intercettati anche gli errori che avvengono dentro una [Subroutine](./subroutine.md) o una [Function](./function.md) chiamata dal try.
- Un try può stare dentro un altro try. Un errore nella parte catch di quello interno va al catch di quello esterno.
- Un try ha la precedenza su una routine [OnError](./onerror.md): un errore dentro un try va al suo catch.

Nel catch, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) e [LastErrorMessage](./lasterrormessage.md) ti dicono di quale errore si tratta.

### Esempio

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t

visualizzerà

    9/-1= -9.0
    division by zero
    9/1= 9.0

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|         |                |
|---------|----------------|
| 1.0.0.2 | Nuovo in questa versione |
