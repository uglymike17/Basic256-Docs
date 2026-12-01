---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (Função)

### Formato

**clickb**\
**clickb** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve os botões do rato em que o utilizador clicou da última vez (se o ponteiro estava sobre a área de gráficos). Devolve 0 se ainda não foi registado nenhum clique.

| Valores devolvidos      |       |
|-------------------------|-------|
| Constante               | Valor |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

### Exemplo

    # apagar um clique anterior do rato
    clickclear
    # esperar que o utilizador clique com o rato
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # mostrar onde o utilizador clicou
    print "The user clicked at (" + clickx + "," + clicky + ")"

### Ver também

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### Histórico

|            |                       |
|------------|-----------------------|
| 0.9.4d | Novo nesta versão |
| 1.99.99.58 | Acrescentadas as constantes com nome |
