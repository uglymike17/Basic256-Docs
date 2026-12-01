---
title: "Sintaxe dos programas"
sidebar_label: "Sintaxe dos programas"
---

## Sintaxe dos programas

Um programa BASIC256 é uma lista de instruções, normalmente uma por linha, executadas de cima para baixo até o programa chegar a [end](./end.md) ou passar da última linha. São permitidas linhas em branco, que são ignoradas.

Esta página trata da pontuação e das regras de linhas da linguagem e — o que é mais útil se já conhece outro BASIC — dos poucos sítios em que o BASIC256 faz as coisas de outra maneira. Os comentários, os [maps](#maps-associative-arrays) e a [cor](#color-pen-and-brush) são os que mais provavelmente o surpreendem. Quando um assunto tem a sua própria página de referência, há uma ligação para ela.

## Comentários

Um comentário é texto que o interpretador ignora. Começa-se um com `#` ou com [rem](./rem.md), e vai até ao fim da linha.

    # esta linha inteira é um comentário
    rem esta também
    print "hello"      # um comentário pode vir depois de uma instrução
    print "world"      : rem  ...ou depois de um ":" assim

Há duas coisas que confundem quem vem de outros dialetos de BASIC:

- **O apóstrofo `'` *não* é um comentário.** No BASIC256 é uma segunda maneira de escrever uma string, por isso `'abc'` é exatamente o mesmo valor que `"abc"`. Se escrever `x = 5  ' set x` à espera de um comentário, o texto do género `' set x '` é lido como uma string, e não ignorado. Use `#`.
- **`//` também não é um comentário.** O BASIC256 só reconhece `#` e `rem`.

## Instruções, linhas e instruções compostas

Normalmente, cada instrução fica na sua linha. Pode, no entanto, pôr várias instruções numa linha, separando-as com `:` (dois pontos). A isto chama-se uma *instrução composta*.

    total = 0 : for t = 1 to 10 : total = total + t : next t : print total

`?` é uma abreviatura de [print](./print.md), útil em linhas compostas e em testes rápidos:

    ? "x is " ; x        # o mesmo que: print "x is " ; x

Cuidado ao misturar um [if](./if.md) de uma só linha numa linha composta. A forma de uma linha `if condição then instrução` trata o resto da linha como a parte *then*, por isso instruções que queria executar sempre, depois de um `:`, podem ficar dentro do `if`. Na dúvida, use a forma em bloco em linhas separadas:

    if score > 100 then
        print "you win"
    end if

## Etiquetas

Uma linha pode começar com uma *etiqueta*: um nome seguido imediatamente (sem espaço) de dois pontos. As etiquetas são o destino de [goto](./goto.md), [gosub](./gosub.md) e [onerror](./onerror.md). Ao contrário dos BASIC clássicos, o BASIC256 **não tem números de linha** — dá-se um nome aos sítios para onde se quer saltar. Os nomes das etiquetas distinguem maiúsculas de minúsculas.

    print "before"
    gosub display
    print "after"
    end

    display:  print "in the subroutine"
    return

## Maps (arrays associativos) {#maps-associative-arrays}

É esta a diferença que mais provavelmente apanha os programadores vindos de outras linguagens. Em muitas linguagens, `map` quer dizer “aplicar uma função a cada elemento de uma lista”. No BASIC256, [map](./map.md) é uma **instrução que declara um array associativo** — um dicionário/tabela de dispersão cujos elementos são procurados por uma chave *string* em vez de um índice numérico.

Declare a variável com `map` e depois atribua e leia elementos com um índice string:

    map ages
    ages["alice"] = 30
    ages["bob"]   = 42

    print ages["alice"]        # 30
    print length(ages)         # número de chaves -> 2

Percorra-o com [for each](./foreach.md). A variável do ciclo recebe cada **chave**, e as chaves são visitadas por ordem:

    for each name in ages
        print name + " is " + ages[name]
    next name

Uma chave a que nunca foi dado valor está *sem valor atribuído*; teste-a com [assigned](./assigned.md) ou [typeof](./typeof.md), e remova uma chave com `unassign`:

    if assigned(ages["carol"]) then print ages["carol"]
    unassign ages["bob"]

Não confunda os dois tipos de coleção: um array simples, criado com [dim](./dim.md), é indexado por inteiros a começar em 0, enquanto um `map` é indexado por strings. (Ambos aceitam `[?]` para saber o seu tamanho — veja [abaixo](#other-differences-at-a-glance).)

## Cor (caneta e pincel) {#color-pen-and-brush}

A instrução [color](./color.md) do BASIC256 é mais rica do que o `COLOR primeiro_plano, fundo` de modo texto dos BASIC mais antigos, que escolhia de uma pequena paleta fixa. Aqui, `color` define a **caneta** gráfica (o contorno das formas e a cor dos pontos e das linhas) e o **pincel** (o preenchimento das formas fechadas), com toda a gama ARGB de 32 bits.

- **Um valor define as duas**, a caneta e o pincel, com essa cor.
- **Dois valores definem-nas separadamente**: `color caneta, pincel`.

Uma cor pode ser indicada de seis maneiras:

1. uma constante da linguagem, como `RED`, `DARKBLUE`, `WHITE` ou `CLEAR`, escrita sem aspas;
2. um valor ARGB inteiro, em que o valor compactado é `((a * 256 + r) * 256 + g) * 256 + b` e cada componente vai de 0 a 255 (`a` = 0 transparente … 255 opaco);
3. a função [rgb](./rgb.md) com 3 ou 4 números, por exemplo `rgb(255, 160, 160)`;
4. a função [hsv](./hsv.md) com 3 ou 4 números — tonalidade de 0 a 360, e depois a saturação, o valor e o alfa opcional em percentagem de 0 a 100 — por exemplo `hsv(30, 80, 100)`;
5. uma string com um nome de cor SVG, como `"firebrick"` ou `"papayawhip"`;
6. uma string hexadecimal, `"#rrggbb"` ou `"#aarrggbb"`, por exemplo `"#fab856"`.

**As constantes escrevem-se sem aspas, os nomes SVG são strings.** Só as constantes da linguagem do ponto 1 se escrevem como palavras simples. Um nome de cor SVG é uma *string* e tem de estar entre aspas:

    color red            # constante da linguagem -- sem aspas
    color "firebrick"    # nome de cor SVG -- aspas obrigatórias

Esquecer as aspas não é um erro de sintaxe, e é por isso que o engano passa facilmente despercebido: `color firebrick` lê `firebrick` como o nome de uma *variável* e não como uma cor, por isso o programa continua sem definir a cor que queria.

    clg
    color rgb(128, 128, 128)
    rect 0, 0, graphwidth, graphheight

    penwidth 5
    color green, red             # contorno verde, preenchimento vermelho
    circle 100, 100, 50

    color "firebrick", "#fab856" # nome SVG + string hexadecimal
    rect 150, 150, 100, 100

    color hsv(200, 60, 90)       # tonalidade 200 no círculo: um azul-celeste
    circle 70, 230, 40

    color "papayawhip", "clear"  # pincel CLEAR -> sem preenchimento
    rect 175, 175, 100, 100

`CLEAR` é especial: um pincel `CLEAR` desenha uma forma sem preenchimento, e pôr **ambos**, a caneta e o pincel, a `CLEAR` apaga os píxeis, deixando-os transparentes — útil para construir sprites. Use [getcolor](./getcolor.md) e [getbrushcolor](./getbrushcolor.md) para ler os valores atuais.

**Forma obsoleta.** A antiga instrução de três números `color r, g, b` está obsoleta e dá um aviso do compilador. Escreva `color rgb(r, g, b)`.

## Outras diferenças num relance {#other-differences-at-a-glance}

Para quem vem de outro BASIC, os restantes pontos que convém saber:

- **Não há números de linha.** O controlo do fluxo usa etiquetas com [goto](./goto.md)/[gosub](./gosub.md), e instruções estruturadas como [for](./for.md) e [if](./if.md).
- **As variáveis string terminam em `$`** (`name$`), e os nomes das variáveis **distinguem maiúsculas de minúsculas**.
- **As strings literais** podem ser escritas com aspas *ou* com plicas: `"text"` e `'text'` são o mesmo.
- **Os inteiros literais** podem ser escritos em binário (`0b1110`), octal (`0o177`) ou hexadecimal (`0xff`), além de decimal.
- **`?` quer dizer `print`**, e **`array[?]`** dá o número de elementos de um array ou de um map — com `array[?,]` para o número de linhas e `array[,?]` para o número de colunas de um array bidimensional.

## Ver também

[Rem](./rem.md), [Print](./print.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Map](./map.md), [Dim](./dim.md), [Color](./color.md), [Rgb](./rgb.md), [Hsv](./hsv.md), [Variáveis](./variables.md)
