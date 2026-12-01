---
title: "A área de texto"
sidebar_label: "A área de texto"
---

## A área de texto

A área de texto é o painel onde [Print](./print.md) escreve e onde [Input](./input.md) faz as suas perguntas. Durante a maior parte da vida da linguagem, um programa só podia fazer duas coisas com ela: escrever no fim e esvaziá-la com [Cls](./cls.md). A versão 2.3 dá ao programa o resto — onde o texto aparece no painel, de que cor é, com que tipo de letra está escrito e, se o programa o pedir, um ecrã de caracteres fixo, como aquele em que escreviam os computadores domésticos dos anos oitenta.

Oito palavras novas fazem tudo isto:

| Palavra | Tipo | O que faz |
|---------------------------------------|-----------|------------------------------------------------------------|
| [Locate](./locate.md) | instrução | põe o cursor numa coluna e numa linha |
| [TextCol](./textcol.md) | função | a coluna onde o próximo print vai escrever |
| [TextRow](./textrow.md) | função | a linha onde o próximo print vai escrever |
| [TextColor](./textcolor.md) | instrução | a cor dos caracteres e da faixa por trás deles |
| [TextBackground](./textbackground.md) | instrução | a cor de toda a janela |
| [TextFont](./textfont.md) | instrução | a família, o tamanho, a espessura e a inclinação |
| [TextScreen](./textscreen.md) | instrução | transforma a janela num ecrã de caracteres fixo |
| [TextChar](./textchar.md) | função | lê um carácter desse ecrã |

### Onde vai parar o próximo carácter

[Locate](./locate.md) move o cursor de texto, para que o próximo [Print](./print.md) ponha os caracteres onde indicar, em vez de no fim do que já lá está. As colunas e as linhas contam-se **a partir de zero**, na mesma orientação que a janela de gráficos: primeiro na horizontal, depois na vertical, com 0, 0 no canto superior esquerdo.

O que é escrito depois de um **locate** *substitui* os caracteres onde cai, em vez de os empurrar, e é isso que permite a um programa reescrever sempre o mesmo sítio — uma pontuação, um relógio, um contador — sem redesenhar nada à volta:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

As linhas e colunas que ainda não existem são preenchidas com espaços, por isso **locate** cai sempre onde foi pedido, mesmo numa janela vazia. Um [Print](./print.md) simples não é afetado: deixa o cursor no fim do texto, onde não há nada para substituir.

[TextCol](./textcol.md) e [TextRow](./textrow.md) leem a posição, o que permite a um programa tomar nota de um sítio, escrever noutro e voltar:

    c = textcol
    r = textrow
    locate 0, 20
    print "a message at the foot of the window";
    locate c, r

As duas indicam onde o *programa* está prestes a escrever, e não onde possa ter clicado com o rato, por isso `locate textcol, textrow` é uma instrução que não faz absolutamente nada. Há uma subtileza que convém saber: todos os argumentos de um [Print](./print.md) são calculados antes de qualquer parte chegar à janela, por isso **textcol** lido dentro de um [Print](./print.md) indica a posição tal como era *antes* de esse print começar, e não à medida que avança na linha. Leia-o na linha seguinte se quiser saber onde uma linha acabou.

### Cor

[TextColor](./textcolor.md) define a cor com que [Print](./print.md) escreve. Com duas cores, a segunda é pintada **por trás dos caracteres** — uma faixa só da largura do próprio texto; com uma, qualquer faixa definida antes é apagada. [TextBackground](./textbackground.md) pinta, em vez disso, **a janela inteira**, incluindo as linhas onde nada foi escrito, e o cursor de texto segue a cor do texto, para continuar visível sobre uma cor escura. É o par que recria o aspeto de uma consola antiga:

    textcolor "white", "darkblue"     # uma faixa azul só por trás dos caracteres
    textbackground "darkblue"         # a janela inteira fica azul

As cores indicam-se exatamente como na instrução gráfica [Color](./color.md): uma constante de cor, um valor ARGB inteiro, a função [Rgb](./rgb.md), um nome de cor SVG numa string, ou uma string de algarismos hexadecimais a começar por "\#". Assim, `textcolor "yellow", "blue"` lê-se como soa. O texto que já está no ecrã mantém a cor com que foi escrito — estas instruções aplicam-se ao que é escrito depois, e não ao que já lá está.

Qualquer das duas instruções escrita sozinha, sem cor nenhuma, devolve essa parte da janela ao tema.

### Limpar

[Cls](./cls.md) apaga o texto e **mantém** as cores e o tipo de letra, como sempre acontecia numa consola, por isso um programa pode limpar o ecrã quantas vezes quiser sem ter de voltar a dizer o que pretende. O cursor fica no canto superior esquerdo.

Tudo isto — cores, tipo de letra e forma do ecrã — volta ao normal quando um programa arranca, por isso um programa nunca pode deixar a janela ao seguinte num estado em que o texto fique invisível ou a forma esteja errada.

### O tipo de letra

[TextFont](./textfont.md) recebe os mesmos argumentos que a instrução gráfica [Font](./font.md): um nome de família, um tamanho em pontos, uma espessura de 1 a 100 (fina é cerca de 25, normal 50, negrito 75) e um indicador de itálico. Os argumentos omitidos ficam com os valores normais, e `textfont ""` volta ao tipo de letra escolhido nas Preferências.

:::warning
**textfont "monospace" não funciona no Windows.** Os nomes de família genéricos não são reconhecidos aí, e em vez disso é devolvido um tipo de letra *proporcional*, por isso `iiii` e `MMMM` ficam com larguras diferentes e nada fica alinhado. Peça uma família real pelo nome — **"Courier New"** existe no Windows e no macOS, e no Linux corresponde a um tipo de letra de largura fixa.
:::

O tipo de letra importa aqui mais do que parece, porque na janela normal uma coluna é um *carácter* e não uma distância fixa na janela. Uma caixa desenhada com [Locate](./locate.md), ou colunas de números alinhadas com ele, só ficam direitas num tipo de letra de largura fixa. O ecrã fixo elimina o problema por completo.

### Um verdadeiro ecrã de caracteres

[TextScreen](./textscreen.md) transforma a janela num ecrã fixo do tamanho pedido, primeiro as colunas e depois as linhas:

    textscreen 40, 25

Num ecrã fixo, **uma coluna é mesmo uma coluna**. Os caracteres são dispostos numa grelha e não segundo a largura das letras, por isso uma caixa desenhada com `+`, `-` e `|` fecha certinha, e as colunas de números ficam alinhadas umas por baixo das outras, seja qual for o tipo de letra. O ecrã é ajustado à janela e centrado nela, por isso as letras crescem e encolhem quando a janela muda de tamanho e o programa não precisa de saber o tamanho que ela tem, enquanto as casas mantêm a forma que o tipo de letra lhes dá, por mais que se arraste a janela — um terceiro argumento, `textscreen 8, 8, true`, torna as casas quadradas, que é o que pede um tabuleiro ou um desenho feito de caracteres; [TextFont](./textfont.md) continua a escolher a família, a espessura e a inclinação, mas o tamanho que recebe é ignorado, porque só há um tamanho que cabe.

Escrever para lá da última coluna continua no início da linha seguinte, e escrever para lá da última linha faz o ecrã subir uma linha. Um carácter que apenas preenche a última casa da última linha não faz o ecrã deslocar por si só — o ecrã mexe quando chega o carácter seguinte.

:::warning
**O que sai pelo topo perde-se.** Um ecrã é um ecrã e não um rolo — exatamente como nas máquinas que isto recria — por isso não há nada para onde voltar atrás nem histórico guardado. Um programa que queira manter algo à vista deve escrevê-lo num sítio onde não vá ser apagado pelo deslocamento, ou usar a janela normal.
:::

Tudo o resto quer dizer o mesmo num ecrã fixo e na janela normal: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) e [Print](./print.md), e também Copiar, Colar e Imprimir da barra de ferramentas. Há duas coisas que convém saber sobre o uso do ecrã à mão. **Manter Alt premido enquanto se arrasta** seleciona um retângulo em vez de uma sequência de texto, que é o que se quer para tirar uma caixa, ou uma coluna, de um desenho. E **a tecla Tab chega ao programa** em vez de passar para a janela seguinte, por isso um programa pode lê-la com [Key](./key.md) e usá-la para saltar entre os campos de um formulário desenhado com [Locate](./locate.md).

[TextChar](./textchar.md) lê um único carácter do ecrã — `textchar(coluna, linha)`, a contar de zero como tudo o resto aqui. É a mesma ideia que `SCREEN$` no ZX Spectrum, ou ler a memória de ecrã num Commodore 64, e é a forma de um jogo saber o que está na casa para onde vai mover-se. Uma casa onde nada foi escrito contém um espaço. É devolvida uma string vazia quando não há mesmo nada para ler: fora do ecrã, na janela normal com deslocamento, que não tem casas para ler, ou com `--silent`, que não tem janela nenhuma. Lê o ecrã tal como está *agora*, por isso, depois de um deslocamento, devolve o que passou para essa casa e não o que lá foi escrito no início.

**textscreen** escrito sozinho devolve a janela normal com deslocamento, com tudo o que foi escrito antes da mudança ainda lá.

### Qual das duas usar

A janela normal serve para saídas que crescem: registos, listas, respostas — tudo aquilo que um leitor vá querer percorrer para trás. O ecrã fixo serve para tudo o que é *disposto* num espaço: formulários, tabuleiros, painéis, jogos, tabelas de números, onde uma coluna tem de ser uma coluna e o programa prefere reescrever uma casa a acrescentar uma linha.

### Exemplo

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "BASIC-256 TERMINAL 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " columns really are columns ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "the square at 5,4 holds [" + textchar(5,4) + "]";
    locate 2, 10
    print "press a key for the ordinary window";
    while key = 0
    end while

    textscreen

### Ver também

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Disponibilidade

As instruções da área de texto fazem parte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256), e foram acrescentadas no BASIC-256 2.3.
