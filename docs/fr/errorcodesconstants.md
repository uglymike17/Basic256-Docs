---
title: "Constantes des codes d’erreur"
sidebar_label: "Constantes des codes d’erreur"
---

## Constantes des codes d’erreur

Chaque numéro d’erreur et d’avertissement a un nom, comme ERROR_DIVZERO (50) ou WARNING_VARNOTASSIGNED (65549). La plupart de ces noms sont aussi des constantes de BASIC-256 : un programme peut donc comparer [LastError](./lasterror.md) à un nom plutôt qu’à un numéro. Comme toutes les constantes, elles peuvent s’écrire en minuscules.

La liste complète des numéros, noms et messages se trouve sur la page [Codes d’erreur](./errorcodes.md). Les noms marqués † n’y ont qu’un numéro, sans constante.

### Exemple

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division par zéro"
    end try
    print error_divzero
    print warning_varnotassigned

affichera

    division par zéro
    50
    65549

### Voir Aussi

[Codes d’erreur](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historique

|         |                           |
|---------|---------------------------|
| 2.0.0.0 | Ajouté à la documentation |
