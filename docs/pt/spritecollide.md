---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (Função)

### Formato

**spritecollide** ( *número_do_sprite*, *número_do_sprite* )\
**spritecollide** ( *número_do_sprite*, *número_do_sprite*, [exato](./booleanexpressions.md) )

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

A função devolve verdadeiro se os dois sprites estiverem a colidir.

Sem o terceiro argumento, ou quando *exato* é falso, cada sprite é tratado como o retângulo de toda a sua imagem, incluindo as partes transparentes. Um sprite que foi ampliado ou rodado com [Spriteplace](./spriteplace.md) ou [Spritemove](./spritemove.md) é tratado como o seu retângulo ampliado e rodado. Isto é rápido, mas com sprites redondos ou de forma irregular pode indicar uma colisão antes de as formas visíveis se tocarem.

Quando *exato* é verdadeiro, a função só devolve verdadeiro se um píxel não transparente de um sprite estiver sobre um píxel não transparente do outro. Isto é mais lento, por isso um programa pode testar primeiro os retângulos e só fazer o teste exato quando eles se sobrepõem.

Um sprite escondido nunca colide com nada. Um número de sprite comparado consigo próprio devolve sempre verdadeiro.

### Exemplo

    # dois triângulos cujas caixas se sobrepõem mas cujas formas não se tocam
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

vai mostrar

    1
    0
    1

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.6n | Novo nesta versão |
