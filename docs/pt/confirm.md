---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Função)

### Formato

**confirm** ( [mensagem](./expressions.md) )\
**confirm** ( [mensagem](./expressions.md), [expressão_booleana](./booleanexpressions.md))

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Esta função mostra uma caixa de mensagem com os botões “Sim” e “Não”. É devolvido verdadeiro quando o utilizador escolhe “Sim” e falso quando escolhe “Não”. Pode definir o botão predefinido dando a um segundo argumento o valor true ou false.

### Exemplo

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

desenha\
![Confirm](@site/static/img/wiki/confirm.png)

### Ver também

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.42 | Novo nesta versão |
