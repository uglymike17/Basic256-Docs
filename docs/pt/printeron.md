---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Instrução)

### Formato

**printeron**\
**printer on**

### Descrição

Liga a impressão. Com a impressão ligada, os comandos gráficos [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) e [Text](./text.md) desenham na página da impressora e não na área de gráficos do ecrã. [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) e [TextWidth](./textwidth.md) também dão informação sobre a página gráfica da impressora.

Depois de as páginas estarem desenhadas, a instrução [printeroff](./printeroff.md) envia o documento para a impressora escolhida ou para um ficheiro PDF. O dispositivo e as suas opções podem ser configurados no menu Editar > Preferências, no separador Impressão.

### Exemplo

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### Ver também

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.70 | Novo nesta versão |
