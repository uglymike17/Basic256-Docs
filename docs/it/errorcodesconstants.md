---
title: "Costanti dei codici di errore"
sidebar_label: "Costanti dei codici di errore"
---

## Costanti dei codici di errore

Ogni numero di errore e di avviso ha un nome, come ERROR_DIVZERO (50) o WARNING_VARNOTASSIGNED (65549). La maggior parte di questi nomi sono anche costanti di BASIC-256, quindi un programma può confrontare [LastError](./lasterror.md) con un nome invece che con un numero. Come tutte le costanti, si possono scrivere in minuscolo.

L'elenco completo di numeri, nomi e messaggi è nella pagina [Codici di errore](./errorcodes.md). I nomi segnati con † in quella pagina hanno solo un numero, non una costante.

### Esempio

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

visualizzerà

    division by zero
    50
    65549

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Aggiunto alla documentazione |
