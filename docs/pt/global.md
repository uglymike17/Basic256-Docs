---
title: "Global"
sidebar_label: "Global"
---

## Global (Instrução)

### Formato

**global** [lista_de_variáveis_globais](./variables.md)\

### Descrição

Global define uma lista de uma ou mais variáveis (separadas por vírgulas) que podem ser lidas e alteradas dentro de [Subroutines](./subroutine.md) e [Functions](./function.md). Podem ser variáveis simples ou variáveis array.

As variáveis globais só podem ser definidas fora de qualquer bloco de instruções e devem ser definidas ANTES de chamar uma [Function](./function.md) ou uma [Subroutine](./subroutine.md).

### Exemplo

    global a, name$
    dim a(10)
    dim name$(10)
    a = {1,4,6,8,45,34,76,98,43,12}
    name$ = {"Bob","Sue","Sam","Jim","Luis","Guido","Steve","Angela","Joe","Paul"}
    t = 99
    call printnames()
    print t + " was unchanged - not global"
    end

    subroutine printnames()
      for t = 0 to name$[?] -1
        print a[t] + " " + name$[t]
      next t
    end subroutine

mostra

    1 Bob
    4 Sue
    6 Sam
    8 Jim
    45 Luis
    34 Guido
    76 Steve
    98 Angela
    43 Joe
    12 Paul
    99 was unchanged - not global

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Novo na versão

0.9.9.1
