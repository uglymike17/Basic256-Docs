---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Função)

### Formato

**keypressed** ( [expressão](./expressions.md) )

devolve [expressão_booleana](./booleanexpressions.md) ou [expressão_inteira](./integerexpressions.md)

### Descrição

A função KeyPressed devolve verdadeiro ou falso conforme uma tecla esteja a ser premida nesse momento, ou devolve o número de teclas que estão a ser premidas. Ao contrário da função [key](./key.md), que esvazia o buffer do teclado, a função KeyPressed não o esvazia. Isto permite criar jogos que respondem muito melhor, e outros usos do teclado.

Veja a função [key](./key.md) para uma lista dos códigos de teclas mais comuns, ou veja [aqui](https://doc.qt.io/qt-6/qt.html#Key-enum) a lista completa dos códigos.

### Exemplo

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "use arrows to move the ball, space to exit"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # manter x e y dentro dos limites 0-300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # desenhar a bola
       clg
       circle x,y,10
       refresh
    end while

### Ver também

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Histórico

|            |                |
|------------|----------------|
| 1.99.99.26 | Novo nesta versão |
