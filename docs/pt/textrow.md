---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (Função)

### Formato

**textrow**\
**textrow** ( )

### Descrição

Devolve a linha onde o próximo [Print](./print.md) vai escrever, a contar de zero.

Tal como [TextCol](./textcol.md), indica onde o *programa* está prestes a escrever, e não onde possa ter clicado na janela, por isso

    locate textcol, textrow

deixa o cursor exatamente onde já estava.

Na janela de texto normal, o número da linha cresce à medida que a janela se enche, e uma linha é uma linha escrita — o que resulta de um [Print](./print.md) que termina sem ponto e vírgula — e não uma linha partida para caber na largura. Por isso, o número quer dizer o mesmo, esteja ou não ligada a translineação.

Numa janela fixada por [TextScreen](./textscreen.md), a linha nunca pode passar da altura do ecrã menos um. Quando o ecrã está cheio, fica na última linha e o ecrã sobe por baixo dela.

### Exemplo

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # tomar nota de um sítio, ir para outro e voltar
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### Ver também

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
