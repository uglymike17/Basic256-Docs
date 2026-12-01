---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (Função)

### Formato

**textchar** ( [coluna](./integerexpressions.md), [linha](./integerexpressions.md) )

### Descrição

Devolve, como string, o único carácter que está numa casa do ecrã de caracteres. As colunas e as linhas contam-se a partir de zero, na mesma orientação que [Locate](./locate.md).

É assim que um programa lê o que já está desenhado — útil num jogo que precisa de saber o que está na casa para onde vai mover-se, e é a mesma ideia que `SCREEN$` no ZX Spectrum ou ler a memória de ecrã num Commodore 64. Uma casa onde nada foi escrito contém um espaço.

É devolvida uma **string vazia** quando não há nada para ler:

- quando a coluna ou a linha está fora do ecrã;
- quando a janela não é um ecrã fixo, ou seja, quando não foi usado [TextScreen](./textscreen.md), porque a janela normal com deslocamento não tem casas para ler;
- quando o programa é executado com `--silent`, que não tem janela nenhuma.

**textchar** lê o ecrã tal como está *agora*. Depois de o ecrã ter deslocado, diz o que passou para essa casa, e não o que lá foi escrito no início.

### Exemplo

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

vai mostrar

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

Ler uma linha inteira é um ciclo pelas colunas:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### Ver também

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
