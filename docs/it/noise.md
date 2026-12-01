---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Funzione)

### Formato

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) , [z](./numericexpressions.md) )

### Descrizione

Restituisce un valore regolare e ripetibile tra -1 e 1, preso da un campo di rumore OpenSimplex. Dagli un numero per un valore preso lungo una linea, due per un valore preso da un piano, o tre per un valore preso dallo spazio.

Noise non è [rand](./rand.md). Rand ti dà un valore senza legami con il precedente ogni volta che lo chiami, e per costruzione mai lo stesso due volte di fila. Noise è un paesaggio che c'è già: la stessa coordinata dà sempre lo stesso valore, e coordinate vicine danno valori vicini. È questo che lo rende utile per terreni, nuvole, texture, percorsi tortuosi e tutto ciò che deve sembrare naturale invece che mescolato a caso.

Il passo tra una coordinata e l'altra decide quanto velocemente cambia il valore. Passi piccoli come 0.01 variano lentamente e danno forme ampie e ondulate; passi grandi come 5 cadono lontano nel campo e danno valori senza legami visibili tra loro.

Il campo è fissato da [seed](./seed.md). Usare sempre lo stesso seme dà lo stesso paesaggio a ogni esecuzione, che è ciò che vuoi mentre lavori ancora a un programma. Senza seme ottieni un paesaggio diverso a ogni esecuzione, esattamente come con [rand](./rand.md).

Il valore si avvicina a -1 e a 1 senza mai raggiungerli del tutto, quindi un campione breve non copre tutto l'intervallo. Se ti serve un valore da 0 a 1 usa `(noise(x)+1)/2`.

La forma unidimensionale non è il campo bidimensionale letto lungo y=0. OpenSimplex non ha una forma unidimensionale propria, quindi **noise(x)** percorre una linea del piano volutamente inclinata rispetto alla griglia — leggere dritto lungo un asse attraverserebbe il campo con un angolo che si ripete, e la regolarità si vedrebbe.

La forma tridimensionale serve per immagini che cambiano. Disegna con x e y come al solito e usa z come tempo: fai avanzare un po' z a ogni fotogramma e ogni punto dell'immagine cambia dolcemente, così le nuvole scorrono, l'acqua si increspa e il fuoco tremola invece di restare fermi. Il campo è ruotato in modo che x e y diano il meglio, ed è per questo che è z quella da far muovere. Una fetta a z = 0 è un campo a sé, quindi **noise(x, y, 0)** non dà lo stesso valore di **noise(x, y)**.

### Esempio

    # un paesaggio ondulato disegnato attraverso la finestra grafica
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Secondo esempio

    # la stessa coordinata dà sempre lo stesso valore
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

visualizzerà

    0.06553833932
    0.06553833932
    -0.84611207247

### Terzo esempio - più dettaglio con le ottave

**noise** ti dà un'ottava: uno strato regolare con un solo livello di dettaglio. I paesaggi reali hanno dettagli a più scale insieme — colline ampie, piccole alture sopra di esse, e asperità sopra quelle. Lo ottieni sommando più strati di rumore, ciascuno due volte più fine e con metà della forza del precedente. Si chiama moto browniano frazionario (fractal Brownian motion), ed è un breve ciclo, non qualcosa di incorporato nel linguaggio:

    function fbm(x, octaves)
       # somma strati di rumore, ognuno con metà forza e doppio dettaglio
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
       # dividere per la forza totale mantiene il risultato tra -1 e 1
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

Due numeri controllano il risultato. **octaves** è quanti strati sommare — quattro o cinque di solito bastano, e ogni strato in più aggiunge meno del precedente. Lo 0.5 è la *persistenza*, quanta forza ogni strato conserva di quello prima: sotto 0.5 dà forme morbide e arrotondate, sopra dà forme ruvide e frastagliate.

Lo stesso ciclo funziona per le forme a due e tre dimensioni — usa `noise(x * frequency, y * frequency)` e passa ogni coordinata.

### Quarto esempio - nuvole che si muovono

    # nuvole che cambiano man mano che z avanza, come il tempo che passa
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

Un passo più grande per z fa cambiare le nuvole più in fretta; uno più piccolo le fa scorrere lentamente.

### Vedi anche

[Rand](./rand.md), [Seed](./seed.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.1.2 | Nuovo in questa versione |
| 2.3 | Una terza coordinata legge un campo tridimensionale |
