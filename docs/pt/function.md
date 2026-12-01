---
title: "Function"
sidebar_label: "Function"
---

## Function (Instrução)

### Formato

**function** nome_da_função ( [lista_de_variáveis_da_função](./functionvariablelist.md) )\
(tab)[instrução(ões)](./programsyntax.md)\
**end function**

### Descrição

Cria uma função que recebe zero ou mais valores, os processa e devolve um valor. Uma função pode devolver strings, inteiros e números decimais; o valor é devolvido executando uma instrução [Return](./return.md) com um valor, ou atribuindo um valor ao nome da função e deixando a instrução *End Function* ser executada. Todas as variáveis usadas dentro da função são locais à função e não alteram os valores no código que a chamou.

As variáveis da função são uma lista de zero ou mais variáveis separadas por vírgulas. Os arrays e as variáveis podem ser passados por referência com a definição [Ref](./ref.md).

As funções podem ser definidas em qualquer sítio do programa, mas não dentro de outra função, de uma [Subroutine](./subroutine.md) ou de um bloco de controlo ([If/Then](./if.md), [Do/Until](./do.md), …).

### Exemplo

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

vai mostrar

    HelloHello
    18
    9

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|          |                                |
|----------|--------------------------------|
| 0.9.9.1 | Novo nesta versão |
| 1.99.99. | Removido o tipo de variável/função |
