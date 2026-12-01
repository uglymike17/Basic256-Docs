---
title: "Getbrushcolor"
sidebar_label: "Getbrushcolor"
---

## GetBrushColor (Função)

### Formato

getbrushcolor\
getbrushcolor()

devolve [expressão_rgb](./rgb.md)

### Descrição

Devolve o valor ARGB da cor atual do pincel de desenho (a última definida pela instrução color). O ARGB é calculado pela fórmula ( (a \* 256 + r) \* 256 + g) \* 256 + b, em que o alfa, o vermelho, o verde e o azul estão entre 0 e 255. Uma cor com alfa de 128 ou mais, o que inclui todas as cores opacas, aparece como um número negativo, tal como em [Rgb](./rgb.md), por isso o valor pode ser dado diretamente a [Color](./color.md). Se o pincel tiver sido definido como CLEAR, é devolvido 0. Um programa começa com um pincel preto, -16777216.

### Exemplo

    color red, blue
    print getbrushcolor

vai mostrar

    -16776961

### Ver também

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.28 | Novo nesta versão |
