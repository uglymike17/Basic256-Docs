---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (Instrucción)

### Formato

**printeron**\
**printer on**

### Descripción

Activa la impresión. Con la impresión activada, las instrucciones gráficas [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) y [Text](./text.md) dibujan en la página de la impresora y no en la zona de gráficos de la pantalla. [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) y [TextWidth](./textwidth.md) también dan información sobre la página gráfica de la impresora.

Cuando las páginas de la impresora están listas, la instrucción [printeroff](./printeroff.md) envía el documento a la impresora elegida o a un archivo PDF. El dispositivo y sus opciones se configuran en la pestaña Impresión de Editar > Preferencias.

### Ejemplo

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### Véase también

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.70 | Nuevo en esta versión  |
