---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (Instrucción)

### Formato

**textfont** [nombre_de_fuente](./stringexpressions.md)\
**textfont** [nombre_de_fuente](./stringexpressions.md), [tamaño_en_puntos](./floatexpressions.md)\
**textfont** [nombre_de_fuente](./stringexpressions.md), [tamaño_en_puntos](./floatexpressions.md), [grosor](./floatexpressions.md)\
**textfont** [nombre_de_fuente](./stringexpressions.md), [tamaño_en_puntos](./floatexpressions.md), [grosor](./floatexpressions.md), [cursiva](./booleanexpressions.md)

Cualquiera de las formas de arriba puede escribirse también con los argumentos entre paréntesis.

### Descripción

Establece la fuente con la que escribe [Print](./print.md) en la ventana de texto. Los argumentos son los mismos que los de la instrucción gráfica [Font](./font.md).

El tamaño está en puntos (1/72 de pulgada). El grosor va de 1 a 100: fina es unos 25, normal 50 y negrita 75. El cuarto argumento es verdadero para la cursiva. Los argumentos que se omiten conservan sus valores normales.

**textfont ""** —un nombre vacío— vuelve a la fuente elegida en las Preferencias, que es con la que empieza la ventana.

[Cls](./cls.md) conserva la fuente, y la fuente vuelve a la de las Preferencias cuando empieza un programa.

:::warning
**textfont "monospace" no funciona en Windows.** Allí no se resuelven los nombres de familia genéricos y se devuelve en su lugar una fuente *proporcional*, así que `iiii` y `MMMM` salen con anchos distintos y nada queda alineado. Pide una familia real por su nombre: **"Courier New"** está en Windows y en macOS, y en Linux se asigna a una fuente de ancho fijo.
:::

:::note
En la ventana de texto normal, una columna es un *carácter*, así que alinear columnas o dibujar un recuadro con [Locate](./locate.md) necesita una fuente de ancho fijo. [TextScreen](./textscreen.md) elimina el problema por completo: en una pantalla fija los caracteres se colocan en una cuadrícula sea cual sea la fuente elegida, y **textfont** fija entonces solo la familia, el grosor y la inclinación; el tamaño se ignora porque solo cabe uno.
:::

### Ejemplo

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

### Véase también

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.3     | Nuevo en esta versión  |
