---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Função)

### Formato

**prompt** ( [mensagem](./expressions.md) )\
**prompt** ( [mensagem](./expressions.md) , *expressão_predefinida*)

devolve [expressão_string](./stringexpressions.md)

### Descrição

Esta função mostra uma caixa de mensagem com uma caixa de entrada e devolve, como string, o que o utilizador escreveu na caixa. Pode definir o valor predefinido com um segundo argumento string.

### Exemplo

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

desenha\
![Prompt](@site/static/img/wiki/prompt.png)

### Ver também

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Histórico

|          |                 |
|----------|-----------------|
| 0.9.9.42 | Acrescentada a instrução |
