---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Instrução)

### Formato

**textscreen** [colunas](./integerexpressions.md), [linhas](./integerexpressions.md)\
**textscreen** ( [colunas](./integerexpressions.md), [linhas](./integerexpressions.md) )\
**textscreen** [colunas](./integerexpressions.md), [linhas](./integerexpressions.md), [quadrado](./integerexpressions.md)\
**textscreen** ( [colunas](./integerexpressions.md), [linhas](./integerexpressions.md), [quadrado](./integerexpressions.md) )\
**textscreen**

### Descrição

Transforma a área de texto num ecrã de caracteres fixo do tamanho pedido — o tipo de ecrã em que escreviam os computadores domésticos dos anos oitenta.

Primeiro vêm as colunas e depois as linhas, na mesma orientação que [Locate](./locate.md) e a janela de gráficos: primeiro na horizontal, depois na vertical.

Num ecrã fixo, **uma coluna é mesmo uma coluna**. Os caracteres são dispostos numa grelha e não segundo a largura das letras, por isso uma caixa desenhada com `+`, `-` e `|` fecha certinha, e as colunas de números ficam alinhadas umas por baixo das outras, seja qual for o tipo de letra do editor. É a única coisa que [Locate](./locate.md) não pode garantir na janela normal, e a razão por que aí é preciso pedir à mão um tipo de letra de largura fixa.

O ecrã é ajustado à janela e centrado nela, por isso as letras crescem e encolhem quando a janela muda de tamanho e o programa não precisa de saber o tamanho que ela tem. As casas mantêm a forma que o tipo de letra lhes dá, por mais que se arraste a janela — por isso um círculo continua a ser um círculo e um quadrado um quadrado, em vez de serem esticados com a moldura — e o que sobra dos lados, ou em cima e em baixo, fica com a cor do resto do ecrã. [TextFont](./textfont.md) continua a escolher a família, a espessura e a inclinação, mas **o tamanho que recebe é ignorado** enquanto há um ecrã definido — porque só há um tamanho que cabe.

### Casas quadradas

Um terceiro argumento pede **casas quadradas**: casas tão altas como largas. `true`, ou qualquer valor diferente de zero, liga-as; `false`, ou nada, deixa-as desligadas, que é como o ecrã começa.

Sem ele, uma casa tem a forma que o tipo de letra lhe dá — um carácter de largura e uma linha inteira de altura. Uma linha tem de caber maiúsculas, hastes ascendentes e descendentes, por isso num tipo de letra de máquina de escrever como o Courier New a casa fica quase duas vezes mais alta do que larga, exatamente como num terminal. Isso convém à escrita: as letras de uma palavra ficam juntas e as linhas confortavelmente afastadas.

Não convém ao *desenho*. Um carácter usado como ponto, tijolo ou peça — `chr(9679)`, uma letra a fazer de peça, um algarismo a fazer de mosaico — é desenhado com mais ou menos o mesmo tamanho na horizontal e na vertical, por isso numa casa duas vezes mais alta do que larga as linhas parecem muito mais afastadas do que as colunas. Com casas quadradas, o espaçamento é igual: o carácter de baixo fica tão longe como o do lado, que era a disposição das máquinas dos anos oitenta, cuja casa era um quadrado de 8 por 8 píxeis.

O tipo de letra nunca é esticado para encher uma casa quadrada — isso deformaria as letras, que é precisamente o que a grelha tem o cuidado de não fazer. O carácter mantém as suas proporções e é centrado no quadrado. Só é comprimido se a família for mais larga do que a casa, para que nenhum carácter passe para o quadrado do lado.

As casas quadradas costumam significar **caracteres mais pequenos**, porque uma casa quadrada é mais larga do que uma casa de texto e cabem menos na largura da janela: é a largura, e não a altura, que decide o tamanho das letras. O texto num ecrã quadrado também parece muito espaçado, porque cada letra tem um quadrado só para si. Use-as para tabuleiros, grelhas e desenhos, e deixe-as desligadas para tudo o que seja sobretudo feito de palavras.

Escrever para lá da última coluna continua no início da linha seguinte. Escrever para lá da última linha faz o ecrã subir uma linha. Um carácter que apenas preenche a última casa da última linha não faz o ecrã deslocar por si só: o ecrã mexe quando chega o carácter *seguinte*, por isso um programa que pinta o ecrã inteiro fica com o ecrã inteiro para mostrar.

:::warning
**O que sai pelo topo perde-se.** Um ecrã é um ecrã e não um rolo — exatamente como nas máquinas que isto recria — por isso não há nada para onde voltar atrás nem histórico guardado. Um programa que queira manter algo à vista deve escrevê-lo num sítio onde não vá ser apagado pelo deslocamento, ou usar a janela normal.
:::

**textscreen** sozinho, sem argumentos, devolve a janela normal com deslocamento, com tudo o que foi escrito antes da mudança ainda lá. O ecrã também é abandonado quando um programa arranca, por isso um programa nunca pode deixar ao seguinte uma janela com a forma errada.

Tudo o que já conhece continua a funcionar e a querer dizer o mesmo: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) e [Print](./print.md), e também Copiar, Colar e Imprimir da barra de ferramentas.

Há duas coisas que convém saber sobre o uso do ecrã à mão:

- Arrastar com o rato seleciona texto para copiar, e **manter Alt premido enquanto se arrasta seleciona um retângulo** — que é o que se quer para tirar uma caixa, ou uma coluna, de um desenho.
- **A tecla Tab chega ao programa** em vez de passar para a janela seguinte, por isso um programa pode lê-la com [Key](./key.md) e usá-la para saltar entre os campos de um formulário desenhado com [Locate](./locate.md).

[TextChar](./textchar.md) lê um carácter do ecrã.

### Exemplo

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # a caixa fecha certinha porque uma coluna é uma coluna
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " columns really are columns ";

    # até uma família proporcional cai na grelha
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "press a key to go back to the ordinary window";
    while key = 0
    end while

    textscreen

### Exemplo -- casas quadradas para um tabuleiro {#example----square-cells-for-a-board}

    # um tabuleiro de pontos: com casas quadradas, os espaços são iguais nas duas direções
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # o mesmo tabuleiro sem o indicador mostra a diferença: as linhas ficam muito
    # mais afastadas do que as colunas, porque uma casa de texto tem a altura de uma linha

### Ver também

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3 | Novo nesta versão |
