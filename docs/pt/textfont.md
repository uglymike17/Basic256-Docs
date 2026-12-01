---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Instrução)

### Formato

**textfont** [nome_do_tipo_de_letra](./stringexpressions.md)\
**textfont** [nome_do_tipo_de_letra](./stringexpressions.md), [tamanho_em_pontos](./floatexpressions.md)\
**textfont** [nome_do_tipo_de_letra](./stringexpressions.md), [tamanho_em_pontos](./floatexpressions.md), [espessura](./floatexpressions.md)\
**textfont** [nome_do_tipo_de_letra](./stringexpressions.md), [tamanho_em_pontos](./floatexpressions.md), [espessura](./floatexpressions.md), [itálico](./booleanexpressions.md)

Qualquer das formas acima também pode ser escrita com os argumentos entre parênteses.

### Descrição

Define o tipo de letra com que [Print](./print.md) escreve na área de texto. Os argumentos são os mesmos da instrução gráfica [Font](./font.md).

O tamanho é em pontos (1/72"). A espessura vai de 1 a 100 — fina é cerca de 25, normal 50 e negrito 75. O quarto argumento é verdadeiro para itálico. Os argumentos omitidos ficam com os valores normais.

**textfont ""** — um nome vazio — volta ao tipo de letra escolhido nas Preferências, que é aquele com que a janela começa.

[Cls](./cls.md) mantém o tipo de letra, e o tipo de letra volta ao das Preferências quando um programa arranca.

:::warning
**textfont "monospace" não funciona no Windows.** Os nomes de família genéricos não são reconhecidos aí, e em vez disso é devolvido um tipo de letra *proporcional*, por isso `iiii` e `MMMM` ficam com larguras diferentes e nada fica alinhado. Peça uma família real pelo nome: **"Courier New"** existe no Windows e no macOS, e no Linux corresponde a um tipo de letra de largura fixa.
:::

:::note
Na janela de texto normal, uma coluna é um *carácter*, por isso alinhar colunas ou desenhar uma caixa com [Locate](./locate.md) precisa de um tipo de letra de largura fixa. [TextScreen](./textscreen.md) elimina o problema — num ecrã fixo, os caracteres são dispostos numa grelha seja qual for o tipo de letra escolhido, e **textfont** passa a definir só a família, a espessura e a inclinação; o tamanho é ignorado, porque só há um tamanho que cabe.
:::

### Exemplo

    textfont "Courier New", 12
    print "fixed width, so these line up:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "bold serif at 16 point"

    textfont "Courier New", 12, 50, true
    print "italic again"

    textfont ""
    print "and back to the font set in Preferences"

### Ver também

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
