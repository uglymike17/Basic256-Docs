---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (Instrução)

### Formato

**textbackground** cor\
**textbackground** ( cor )\
**textbackground**

### Descrição

Pinta **toda** a área de texto, e não apenas a faixa por trás dos caracteres.

A cor indica-se exatamente como na instrução gráfica [Color](./color.md): uma constante de cor, um valor ARGB inteiro, a função [Rgb](./rgb.md), um nome de cor SVG numa string, ou uma string de algarismos hexadecimais a começar por "\#".

É isto que recria o aspeto de uma consola antiga — branco sobre verde-escuro, âmbar sobre preto, branco sobre laranja. As linhas onde ainda nada foi escrito também ficam pintadas, e o cursor de texto segue a cor do texto, para continuar visível sobre uma cor escura.

**textbackground** sozinho, sem cor, devolve a janela ao tema.

Convém perceber bem a diferença em relação ao [TextColor](./textcolor.md) com dois argumentos:

    textcolor "white", "darkblue"     # uma faixa azul só por trás dos caracteres
    textbackground "darkblue"         # a janela inteira fica azul

[Cls](./cls.md) apaga o texto e mantém a cor, por isso um programa pode limpar o ecrã quantas vezes quiser sem ter de voltar a dizer o que pretende. A janela volta ao tema quando um programa arranca, por isso um programa nunca pode deixá-la ao seguinte num estado em que o texto fique invisível.

### Exemplo

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### Ver também

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
