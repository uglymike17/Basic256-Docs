---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Função)

### Formato

subroutine nome_da_subrotina ( ***ref(**variável**)**,variável* )\
call nome_da_subrotina ( *ref(variável),variável* )\
\
function nome_da_função ( ***ref(**variável**)**,variável* )\
nome_da_função ( *ref(variável),variável* )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Por predefinição, os valores são passados às [Subroutines](./subroutine.md) e [Functions](./function.md) por valor. Isto quer dizer que o valor indicado ao chamar a rotina é copiado para uma variável que pertence à rotina e é totalmente local a ela.\
A declaração **ref()** permite passar à rotina uma referência a uma variável ou a um array. Quando a rotina muda o valor de uma variável referenciada, a mudança é feita na variável original usada na chamada da rotina.

### Exemplo

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # atribuir os elementos do array
       for t = 0 to arraylen-1
          array[t]= t*t
        print array[t]
       next t
    end subroutine

    function totalarray(ref(array),arraylen)
       totalarray = 0
       for t = 0 to arraylen-1
          totalarray += array[t]
       next t
    end function

mostra

    0
    1
    4
    9
    16
    25
    36
    49
    64
    81
    total=285

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.13 | Novo nesta versão |
