---
title: "Key"
sidebar_label: "Key"
---

## Key (Função)

### Formato

key\
key()\
key([obterUnicode](./booleanexpressions.md))

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve imediatamente um valor inteiro que corresponde à tecla que está a ser premida (se o argumento for omitido ou falso), ou o número do carácter Unicode se o argumento for verdadeiro. Se nenhuma tecla tiver sido premida desde a última chamada da função **key**, é devolvido o número zero (0).

No modo Unicode, a função key não devolve teclas como retrocesso (backspace), Esc, setas, Shift, Alt ou Ctrl. Devolve letras maiúsculas e minúsculas.

### Nota

    if key = 47 then print key

não dá o resultado desejado, porque chama key duas vezes seguidas, e cada chamada devolve um valor diferente. Este código faz o que se pretende:

    a = key
    if a = 47 then print a

### Lista parcial de teclas

|  |  |  |  |  |  |  |  |
|----|----|----|----|----|----|----|----|
| ESC=16777216 | Espaço=32 |  |  |  |  |  |  |
| 0=48 | 1=49 | 2=50 | 3=51 | 4=52 | 5=53 | 6=54 | 7=55 |
| 8=56 | 9=57 |  |  |  |  |  |  |
| A=65 | B=66 | C=67 | D=68 | E=69 | F=70 | G=71 | H=72 |
| I=73 | J=74 | K=75 | L=76 | M=77 | N=78 | O=79 | P=80 |
| Q=81 | R=82 | S=83 | T=84 | U=85 | V=86 | W=87 | X=88 |
| Y=89 | Z=90 |  |  |  |  |  |  |
| Seta para baixo=16777237 | Seta para cima=16777235 | Seta para a esquerda=16777234 | Seta para a direita=16777236 |  |  |  |  |

[Clique aqui para ver a lista completa dos valores das teclas](https://doc.qt.io/qt-6/qt.html#Key-enum)

### Exemplo

    #carregue em quaisquer teclas
    loop:
    pause 1
    a = key
    print a+"  "+chr(a)
    goto loop

### Exemplo

    # ler letras unicode até carregar em Ctrl+X
    while true
        k = key(true)
        if k <> 0 then
            print k, chr(k)
            if k = 24 then exit while
        endif
        pause .1
    end while

### Ver também

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Histórico

|          |                                           |
|----------|-------------------------------------------|
| 2.0.0.11 | Acrescentado o argumento opcional de carácter Unicode |
