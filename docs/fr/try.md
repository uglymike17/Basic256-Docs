---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Instruction)

### Format

**try**\
(tab)[instruction(s)](./programsyntax.md)\
**catch**\
(tab)[instruction(s)](./programsyntax.md)\
**end try**

### Description

Exécute les [instruction(s)](./programsyntax.md) du try. Si une erreur d’exécution ou un avertissement se produit, le reste de la partie try est sauté et le programme passe au code du catch. Si tout se passe bien, la partie catch est sautée. Dans les deux cas, le programme continue après **end try**, qui peut aussi s’écrire **endtry**.

- Les erreurs qui se produisent dans une [Subroutine](./subroutine.md) ou une [Function](./function.md) appelée depuis le try sont elles aussi interceptées.
- Un try peut être placé à l’intérieur d’un autre try. Une erreur dans la partie catch du try intérieur est transmise au catch extérieur.
- Un try passe avant un piège [OnError](./onerror.md) : une erreur à l’intérieur d’un try va à son catch.

Dans le catch, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) et [LastErrorMessage](./lasterrormessage.md) indiquent de quelle erreur il s’agit.

### Exemple

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division par zéro"
       end try
    next t

affichera

    9/-1= -9.0
    division par zéro
    9/1= 9.0

### Voir Aussi

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Historique

|         |                |
|---------|----------------|
| 1.0.0.2 | Nouveau dans la version |
