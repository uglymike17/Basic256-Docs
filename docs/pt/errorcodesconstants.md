---
title: "Constantes de códigos de erro"
sidebar_label: "Constantes de códigos de erro"
---

## Constantes de códigos de erro

Cada número de erro e de aviso tem um nome, como ERROR_DIVZERO (50) ou WARNING_VARNOTASSIGNED (65549). A maior parte destes nomes são também constantes do BASIC-256, por isso um programa pode comparar [LastError](./lasterror.md) com um nome em vez de um número. Como todas as constantes, podem ser escritas em minúsculas.

A lista completa de números, nomes e mensagens está na página [Códigos de erro](./errorcodes.md). Os nomes marcados com † nessa página só têm número, não são constantes.

### Exemplo

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

vai mostrar

    division by zero
    50
    65549

### Ver também

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Histórico

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Acrescentado à documentação |
