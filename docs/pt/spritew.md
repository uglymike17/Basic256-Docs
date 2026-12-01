---
title: "Spritew"
sidebar_label: "Spritew"
---

## Spritew (Função)

### Formato

**spritew** ( *número_do_sprite* )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve a largura, em píxeis, de um sprite carregado, tal como aparece no ecrã.

Se o sprite tiver sido ampliado ou rodado por [Spriteplace](./spriteplace.md) ou [Spritemove](./spritemove.md), é a largura do sprite transformado, e não a da imagem de que foi feito. Um sprite com 40 píxeis de largura mede 120 com uma escala de 3 e 20 com uma escala de 0.5.

Um sprite rodado tem a largura da caixa direita que o envolve depois de rodado, por isso o mesmo sprite de 40 píxeis mede cerca de 57 rodado um oitavo de volta, e outra vez 40 com meia volta. É dessa caixa que [Spritecollide](./spritecollide.md) parte, por isso um teste como **if** x > [graphwidth](./graphwidth.md) - **spritew**(n) / 2 mantém um sprite ampliado ou rodado dentro da área de gráficos.

### Ver também

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|        |                                                          |
|--------|----------------------------------------------------------|
| 0.9.6n | Novo nesta versão |
| 2.3 | Segue a escala e a rotação com que o sprite foi colocado |
