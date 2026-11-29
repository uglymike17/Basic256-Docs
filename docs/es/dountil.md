---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### Formato

**do**\
[instrucción(es)](./programsyntax.md)\
**until** *expresión_booleana*

### Descripción

Ejecuta las [instrucciones](./programsyntax.md) que hay dentro del bucle do mientras la *expresión_booleana* sea falsa. Do / Until ejecuta las instrucciones una o más veces. La comprobación se hace después de cada ejecución del código del bucle.

### Véase también

[For / Next](./fornext.md), [While / End While](./while.md)

### Ejemplo

    t = 1
    do
      print t
      t = t + 1
    until t > 5

mostrará

    1
    2
    3
    4
    5

### Nuevo en la versión

0.9.4g
