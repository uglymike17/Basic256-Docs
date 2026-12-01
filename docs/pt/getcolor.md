---
title: "Getcolor"
sidebar_label: "Getcolor"
---

## GetColor (Função)

### Formato

getcolor\
getcolor()

devolve [expressão_rgb](./rgb.md)

### Descrição

Devolve o valor ARGB da cor atual da caneta de desenho (a última definida pela instrução color). O ARGB é calculado pela fórmula ( (a \* 256 + r) \* 256 + g) \* 256 + b, em que o alfa, o vermelho, o verde e o azul estão entre 0 e 255. Uma cor com alfa de 128 ou mais, o que inclui todas as cores opacas, aparece como um número negativo, tal como em [Rgb](./rgb.md), por isso o valor pode ser dado diretamente a [Color](./color.md). Se a caneta tiver sido definida como CLEAR, é devolvido 0. Um programa começa com uma caneta preta, -16777216.

### Exemplo

    color red, blue
    print getcolor

vai mostrar

    -65536

### Ver também

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### Histórico

|          |                              |
|----------|------------------------------|
| 0.9.5m | Novo nesta versão |
| 0.9.9.28 | Passou a devolver um valor ARGB |
