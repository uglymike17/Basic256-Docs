---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (Instrução)

### Formato

**textcolor** cor\
**textcolor** ( cor )\
**textcolor** cor_do_texto, cor_de_fundo\
**textcolor** ( cor_do_texto, cor_de_fundo )\
**textcolor**

### Descrição

Define a cor com que [Print](./print.md) escreve na área de texto.

As cores indicam-se exatamente como na instrução gráfica [Color](./color.md): uma constante de cor, um valor ARGB inteiro, a função [Rgb](./rgb.md), um nome de cor SVG numa string, ou uma string de algarismos hexadecimais a começar por "\#". Assim, **textcolor** "yellow", "blue" lê-se como soa (amarelo sobre azul).

Com dois argumentos, a segunda cor é pintada **por trás dos caracteres**, numa faixa só da largura do próprio texto. Com um argumento, qualquer fundo definido antes é apagado, e os caracteres são desenhados sobre o que estiver por trás.

Para pintar a janela *inteira* em vez da faixa por trás dos caracteres, use [TextBackground](./textbackground.md).

O texto que já está no ecrã mantém a cor com que foi escrito — **textcolor** aplica-se ao que é escrito depois, e não ao que já lá está.

[Cls](./cls.md) apaga o texto e **mantém** as cores, como sempre acontecia numa consola, por isso um programa pode limpar o ecrã quantas vezes quiser sem ter de voltar a dizer o que pretende. Tudo volta ao normal quando um programa arranca, por isso um programa nunca pode deixar a janela ao seguinte num estado em que o texto fique invisível.

Um programa que nunca chama **textcolor** escreve na cor de texto normal, que segue o tema claro ou escuro.

**textcolor** sozinho, sem nenhum argumento, devolve a cor a esse tema — preto num tema claro e branco num tema escuro — e apaga também qualquer fundo. É o equivalente de [TextBackground](./textbackground.md) escrito sozinho, e é o que um programa deve usar para terminar: indicar uma cor como `black` só serve para um dos dois temas, e ficaria invisível no outro.

### Exemplo

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### Ver também

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
