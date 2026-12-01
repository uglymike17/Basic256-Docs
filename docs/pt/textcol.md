---
title: "TextCol"
sidebar_label: "TextCol"
---

## TextCol (Função)

### Formato

**textcol**\
**textcol** ( )

### Descrição

Devolve a coluna onde o próximo [Print](./print.md) vai escrever, a contar de zero.

Indica onde o *programa* está prestes a escrever, e não onde possa ter clicado na janela com o rato. É isso que faz de

    locate textcol, textrow

uma instrução que não faz absolutamente nada: põe o cursor exatamente onde já estava.

Lida em conjunto com [TextRow](./textrow.md), permite a um programa tomar nota de um sítio, escrever noutro e voltar:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

:::note
Todos os argumentos de um [Print](./print.md) são calculados antes de qualquer um deles chegar à janela, por isso **textcol** dentro de um [Print](./print.md) indica a posição tal como era *antes* de esse [Print](./print.md) começar, e não à medida que avança na linha. Se quiser saber onde uma linha acabou, leia **textcol** na linha a seguir.
:::

### Exemplo

    textfont "Courier New", 12
    cls

    locate 12, 3
    print "some text";
    print
    print "that print started at column " + textcol + " ... "

    locate 12, 3
    print "and textcol now reads " + textcol + " after locate"

### Ver também

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
