---
title: "Hsv"
sidebar_label: "Hsv"
---

## Hsv (Função)

### Formato

**hsv** ( [tonalidade](./numericexpressions.md), [saturação](./numericexpressions.md), [valor](./numericexpressions.md) )\
**hsv** ( [tonalidade](./numericexpressions.md), [saturação](./numericexpressions.md), [valor](./numericexpressions.md), [alfa](./numericexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o valor ARGB de uma cor descrita pela sua tonalidade, saturação e valor, em vez de pela quantidade de vermelho, verde e azul que contém. O número devolvido é o mesmo tipo de cor que [Rgb](./rgb.md) devolve, por isso pode ser usado em qualquer sítio onde se usa uma cor: em [Color](./color.md), [Clg](./clg.md), [ImageNew](./imagenew.md) e nos restantes.

- **tonalidade** é a posição no círculo das cores, em graus de 0 a 360: 0 é vermelho, 60 amarelo, 120 verde, 180 ciano, 240 azul, 300 magenta, e 360 volta a ser vermelho.
- **saturação** é a intensidade da cor, de 0 a 100: 0 é um cinzento e 100 é a cor pura.
- **valor** é o brilho, de 0 a 100: 0 é preto, sejam quais forem a tonalidade e a saturação, e 100 é o máximo de brilho da cor.
- **alfa** é a opacidade, de 0 (totalmente transparente) a 100 (totalmente opaco). Se for omitido, é usado 100.

Os quatro podem ser frações, por isso uma tonalidade pode dar a volta ao círculo em pequenos passos, sem saltos. Um valor fora do seu intervalo provoca o erro 141.

O HSV é o mais fácil dos dois quando um programa quer percorrer cores em vez de indicar uma: contar a tonalidade de 0 a 360 percorre todo o arco-íris com um único número, e baixar o valor escurece uma cor sem mudar a cor que é.

Repare que aqui o alfa é uma percentagem, como os outros três, e não de 0 a 255 como em [Rgb](./rgb.md): **hsv**(0, 100, 100, 50) é o mesmo vermelho meio transparente que **rgb**(255, 0, 0, 128).

### Exemplo

    # um círculo de cores: a tonalidade dá a volta ao círculo e a
    # saturação cresce do cinzento no meio até ao máximo na borda
    fastgraphics
    clg black
    for r = 0 to 240 step 3
       for a = 0 to 359
          color hsv(a, r / 240 * 100, 100)
          circle 250 + r * cos(radians(a)), 250 - r * sin(radians(a)), 3
       next a
    next r
    refresh

desenha\
![Hsv](@site/static/img/wiki/hsv.png)

### Ver também

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3.0 | Novo nesta versão |
