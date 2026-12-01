---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (Instrução)

### Formato

**locate** [coluna](./integerexpressions.md), [linha](./integerexpressions.md)\
**locate** ( [coluna](./integerexpressions.md), [linha](./integerexpressions.md) )

### Descrição

Move o cursor de texto na área de texto, para que o próximo [Print](./print.md) ponha os caracteres onde indicar, em vez de no fim do que já lá está.

As colunas e as linhas contam-se **a partir de zero**, na mesma orientação que a janela de gráficos: **locate** 0, 0 é o canto superior esquerdo, o primeiro número é na horizontal e o segundo na vertical.

O que é escrito depois de um **locate** *substitui* os caracteres onde cai, em vez de os empurrar. É isso que permite a um programa reescrever sempre o mesmo sítio — uma pontuação, um relógio, um contador — sem ter de redesenhar tudo à volta:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

As linhas e colunas que ainda não existem são preenchidas com espaços, por isso **locate** cai sempre onde foi pedido, mesmo numa janela vazia. Numa janela fixada por [TextScreen](./textscreen.md) não há nada para preencher nem para onde crescer, por isso uma coluna ou linha fora do ecrã é levada para a mais próxima que está nele.

[Print](./print.md) sozinho não é afetado. Com o cursor no fim do texto, que é onde [Print](./print.md) o deixa, não há nada para substituir nem nada a notar.

[TextCol](./textcol.md) e [TextRow](./textrow.md) leem a posição.

:::note
Na janela de texto normal, uma coluna é um *carácter* e não uma distância fixa na janela, por isso uma caixa desenhada com **locate**, ou colunas de números alinhadas com ele, só ficam direitas num tipo de letra de largura fixa — [TextFont](./textfont.md) "Courier New", por exemplo. Use [TextScreen](./textscreen.md) se quiser que uma coluna seja uma coluna, seja qual for o tipo de letra.
:::

### Exemplo

    textfont "Courier New", 12
    cls

    # uma caixa desenhada movendo o cursor, e não enchendo strings
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hello there";

    locate 0, 9
    print "the box was drawn by position alone"

### Ver também

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
