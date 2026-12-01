---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Anweisung)

### Format

**try**\
(Tab)[Anweisung(en)](./programsyntax.md)\
**catch**\
(Tab)[Anweisung(en)](./programsyntax.md)\
**end try**

### Beschreibung

Führt die [Anweisung(en)](./programsyntax.md) im try-Teil aus. Tritt ein Laufzeitfehler oder eine Warnung auf, wird der Rest des try-Teils übersprungen, und das Programm springt zum Code im catch-Teil. Geht nichts schief, wird der catch-Teil übersprungen. In beiden Fällen geht das Programm nach **end try** weiter, das auch **endtry** geschrieben werden darf.

- Auch Fehler in einer [Subroutine](./subroutine.md) oder [Function](./function.md), die aus dem try-Teil aufgerufen wird, werden abgefangen.
- Ein try darf in einem anderen try stehen. Ein Fehler im catch-Teil des inneren geht an das äußere catch.
- Ein try hat Vorrang vor einer [OnError](./onerror.md)-Fehlerbehandlung: Ein Fehler innerhalb eines try geht an dessen catch.

Im catch-Teil sagen dir [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) und [LastErrorMessage](./lasterrormessage.md), welcher Fehler es war.

### Beispiel

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t

zeigt

    9/-1= -9.0
    division by zero
    9/1= 9.0

### Siehe auch

[Fehlercodes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 1.0.0.2 | Neu in dieser Version |
