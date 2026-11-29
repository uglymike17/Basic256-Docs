---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (Función)

### Formato

**spritecollide** ( *número_de_sprite*, *número_de_sprite* )\
**spritecollide** ( *número_de_sprite*, *número_de_sprite*, [exacto](./booleanexpressions.md) )

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

La función devuelve verdadero si los dos sprites están chocando.

Sin el tercer argumento, o cuando *exacto* es falso, cada sprite se trata como el rectángulo de toda su imagen, incluidas las partes transparentes. Un sprite escalado o girado con [Spriteplace](./spriteplace.md) o [Spritemove](./spritemove.md) se trata como su rectángulo escalado y girado. Es rápido, pero con sprites redondos o de forma irregular puede indicar un choque antes de que se toquen las formas visibles.

Cuando *exacto* es verdadero, la función solo devuelve verdadero si un píxel no transparente de un sprite cae sobre un píxel no transparente del otro. Es más lento, así que un programa puede comprobar primero los rectángulos y hacer la prueba exacta solo cuando se solapan.

Un sprite oculto nunca choca con nada. Un número de sprite comparado consigo mismo siempre devuelve verdadero.

### Ejemplo

    # dos triángulos cuyos rectángulos se solapan pero cuyas formas no se tocan
    spritedim 2
    color red
    spritepoly 0, {0, 0, 60, 0, 0, 60}
    color blue
    spritepoly 1, {60, 0, 60, 60, 0, 60}
    spriteplace 0, 200, 250
    spriteplace 1, 250, 250
    spriteshow 0
    spriteshow 1
    print spritecollide(0, 1)
    print spritecollide(0, 1, true)
    spritemove 1, -30, -30
    print spritecollide(0, 1, true)

mostrará

    1
    0
    1

### Véase también

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.6n | Nuevo en esta versión  |
