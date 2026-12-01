---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Instrução)

### Formato

**subroutine** nome_da_subrotina ( [lista_de_variáveis_da_função](./functionvariablelist.md) )\
(tab)[instrução(ões)](./programsyntax.md)\
**end subroutine**

### Descrição

Cria uma subrotina (ou subprograma) que recebe zero ou mais valores e os processa. Uma subrotina não devolve nenhum valor; limita-se a fazer o que se quer que faça. A execução de uma subrotina termina, e o controlo volta ao programa que a “chamou” ([call](./call.md)), quando é executada uma instrução [Return](./return.md) ou quando se chega à instrução *End Subroutine*. Todas as variáveis usadas dentro da subrotina que não tenham sido declaradas antes como [Global](./global.md) são locais à subrotina e não alteram os valores no código que a chamou.

As variáveis da subrotina são uma lista de zero ou mais variáveis separadas por vírgulas. Os arrays e as variáveis podem ser passados por referência com a definição [Ref](./ref.md).

As subrotinas podem ser definidas em qualquer sítio do programa, mas não dentro de outra [Function](./function.md), de outra [Subroutine](./subroutine.md) ou de um bloco de controlo ([If/Then](./if.md), [Do/Until](./dountil.md), …).

### Exemplo

    # 100 círculos ao acaso
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

desenha\
![Círculos](@site/static/img/wiki/en/subroutine_circle.png)

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|         |                |
|---------|----------------|
| 0.9.9.1 | Novo nesta versão |
