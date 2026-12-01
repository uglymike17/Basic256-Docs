---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Função)

### Formato

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) , [z](./numericexpressions.md) )

### Descrição

Devolve um valor suave e repetível entre -1 e 1, tirado de um campo de ruído OpenSimplex. Dê-lhe um número para um valor tirado ao longo de uma linha, dois para um valor tirado de um plano, ou três para um valor tirado do espaço.

Noise não é [rand](./rand.md). Rand dá-lhe um valor sem relação com o anterior sempre que a chama, e foi feito para nunca dar o mesmo duas vezes seguidas. Noise é uma paisagem que já lá está: a mesma coordenada dá sempre o mesmo valor, e coordenadas próximas dão valores próximos. É isso que o torna útil para terrenos, nuvens, texturas, caminhos sinuosos e tudo o que deva parecer natural em vez de baralhado.

O passo entre coordenadas decide a rapidez com que o valor muda. Passos pequenos, como 0.01, variam devagar e dão formas largas e onduladas; passos grandes, como 5, caem longe uns dos outros no campo e dão valores sem relação visível entre si.

O campo é fixado por [seed](./seed.md). Usar sempre o mesmo número de semente dá a mesma paisagem em cada execução, que é o que se quer enquanto ainda se está a trabalhar num programa. Sem semente, obtém uma paisagem diferente em cada execução, exatamente como acontece com [rand](./rand.md).

O valor aproxima-se de -1 e de 1 sem nunca lá chegar, por isso uma amostra curta não cobre todo o intervalo. Se precisar de um valor de 0 a 1, use `(noise(x)+1)/2`.

A forma unidimensional não é o campo bidimensional lido ao longo de y=0. O OpenSimplex não tem uma forma unidimensional própria, por isso **noise(x)** percorre uma linha do plano que está propositadamente desalinhada da grelha — ler a direito ao longo de um eixo cortaria o campo com um ângulo que se repete, e a regularidade notar-se-ia.

A forma tridimensional serve para imagens que mudam. Desenhe com x e y como de costume e use z como o tempo: avance um pouco o z em cada imagem e cada ponto da imagem muda suavemente, por isso as nuvens deslizam, a água ondula e o fogo crepita em vez de ficarem parados. O campo está rodado de forma a que x e y fiquem com o melhor aspeto, e é por isso que é o z que se deve mexer. Uma fatia em z = 0 é um campo à parte, por isso **noise(x, y, 0)** não dá o mesmo valor que **noise(x, y)**.

### Exemplo

    # uma paisagem ondulada desenhada através da janela de gráficos
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Segundo exemplo

    # a mesma coordenada dá sempre o mesmo valor
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

vai mostrar

    0.06553833932
    0.06553833932
    -0.84611207247

### Terceiro exemplo - mais pormenor com oitavas

**noise** dá uma oitava: uma camada suave com um único nível de pormenor. As paisagens reais têm pormenor a várias escalas ao mesmo tempo — colinas largas, montículos mais pequenos sobre elas, e rugosidade sobre estes. Isso obtém-se somando várias camadas de ruído, cada uma duas vezes mais fina e com metade da força da anterior. Chama-se a isto movimento browniano fracionário (fractal Brownian motion), e é um pequeno ciclo, não algo incluído na linguagem:

    function fbm(x, octaves)
       # somar camadas de ruído, cada uma com metade da força e o dobro do pormenor
       total = 0
       amplitude = 1
       frequency = 1
       maxvalue = 0
       for octave = 1 to octaves
          total = total + noise(x * frequency) * amplitude
          maxvalue = maxvalue + amplitude
          amplitude = amplitude * 0.5
          frequency = frequency * 2
       next octave
       # dividir pela força total mantém o resultado entre -1 e 1
       return total / maxvalue
    end function

    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (fbm(x * 0.005, 5) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

Há dois números que controlam o resultado. **octaves** é o número de camadas a somar — quatro ou cinco costumam chegar, e cada camada a mais acrescenta menos do que a anterior. O 0.5 é a *persistência*, a parte da força da camada anterior que cada camada mantém: menos de 0.5 dá formas suaves e arredondadas, mais dá formas ásperas e recortadas.

O mesmo ciclo funciona para as formas de duas e três dimensões — use `noise(x * frequency, y * frequency)` e passe todas as coordenadas.

### Quarto exemplo - nuvens que se movem

    # nuvens que mudam à medida que z avança, como o tempo a passar
    seed 7
    graphsize 200, 200
    fastgraphics
    z = 0
    while true
       for y = 0 to graphheight-1 step 4
          for x = 0 to graphwidth-1 step 4
             v = (noise(x * 0.02, y * 0.02, z) + 1) / 2
             color rgb(v * 255, v * 255, 255)
             rect x, y, 4, 4
          next x
       next y
       refresh
       z = z + 0.05
    end while

Um passo maior em z faz as nuvens mudarem mais depressa; um passo menor faz com que deslizem devagar.

### Ver também

[Rand](./rand.md), [Seed](./seed.md)

### Histórico

|         |                |
|---------|----------------|
| 2.1.2 | Novo nesta versão |
| 2.3 | Uma terceira coordenada lê um campo tridimensional |
