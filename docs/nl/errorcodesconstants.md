---
title: "Constanten voor foutcodes"
sidebar_label: "Constanten voor foutcodes"
---

## Constanten voor foutcodes

Elk fout- en waarschuwingsnummer heeft een naam, zoals ERROR_DIVZERO (50) of WARNING_VARNOTASSIGNED (65549). De meeste van die namen zijn ook constanten in BASIC-256, zodat een programma [LastError](./lasterror.md) kan vergelijken met een naam in plaats van met een getal. Zoals alle constanten mag je ze ook in kleine letters schrijven.

De volledige lijst met nummers, namen en meldingen staat op de pagina [Foutcodes](./errorcodes.md). De namen die daar met † gemarkeerd zijn, hebben alleen een nummer en geen constante.

### Voorbeeld

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "deling door nul"
    end try
    print error_divzero
    print warning_varnotassigned

toont

    division by zero
    50
    65549

### Zie ook

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Geschiedenis

|         |                                |
|---------|--------------------------------|
| 2.0.0.0 | Toegevoegd aan de documentatie |
