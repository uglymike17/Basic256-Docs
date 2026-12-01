---
title: "Framerate"
sidebar_label: "Framerate"
---

## FrameRate (Istruzione)

### Formato

**framerate** [espressione_numerica](./numericexpressions.md)\
**framerate** ( [espressione_numerica](./numericexpressions.md) )

### Descrizione

Mantiene il ciclo in cui si trova a un numero costante di fotogrammi al secondo.

**framerate** aspetta finché non è *ora* del fotogramma successivo, e non per un tempo fisso. Il tempo che il ciclo ha già speso a disegnare viene tolto dall'attesa invece di esserle aggiunto, quindi la frequenza che chiedi è la frequenza che ottieni, per quanto pesante sia la scena e per quanto veloce sia il computer. Un programma scritto su una macchina veloce mantiene la sua velocità su una lenta, e rallenta solo quando un singolo fotogramma impiega davvero più della sua parte di secondo.

Scrivila una volta nel ciclo, di solito accanto a [Refresh](./refresh.md):

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

Il primo **framerate** di un'esecuzione non aspetta — avvia l'orologio. Ognuno dei successivi aspetta il proprio turno.

Se un fotogramma sfora, cioè impiega più di uno diviso la frequenza, **framerate** non cerca di recuperare il tempo con una raffica di fotogrammi brevi. Ricomincia a contare dal momento in cui il fotogramma lento è finito, quindi un fotogramma pesante costa un fotogramma pesante e niente di più.

**framerate 0** toglie il limite e dimentica i tempi, quindi un **framerate** *n* successivo riparte da quel punto. Una frequenza minore o uguale a zero significa sempre nessun limite.

La frequenza non deve per forza essere un numero intero e può essere cambiata mentre il programma gira. Una frequenza più alta di quella che il ciclo riesce a reggere semplicemente non ha effetto: **framerate** imposta un massimo, non può rendere veloce un ciclo lento.

Come [Pause](./pause.md), l'attesa termina subito se premi il pulsante Stop.

**framerate** non serve solo per disegnare. Qualunque ciclo che debba girare a ritmo costante — leggere una porta, far avanzare una simulazione, aggiornare un display — può usarla.

### FrameRate o Pause?

[Pause](./pause.md) aspetta **per** un certo tempo. **framerate** aspetta **fino a** un certo momento. In un ciclo, tutta la differenza è questa:

    pause 1/60          # il disegno di un fotogramma PIÙ un sessantesimo di secondo
    framerate 60        # un sessantesimo di secondo CONTANDO il disegno

Quindi un ciclo che termina con **pause** 1/60 gira sempre a meno di sessanta al secondo, e ancora più piano man mano che il disegno cresce. Usa [Pause](./pause.md) quando vuoi aspettare un tempo fisso, e **framerate** quando vuoi che un ciclo giri a un ritmo fisso.

### Esempio

    # sessanta fotogrammi a trenta al secondo dovrebbero durare due secondi,
    # anche se ogni fotogramma contiene del lavoro
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # fa le veci del disegno
       framerate 30
    next frame
    print "60 frames took " + ((msec - start) / 1000) + " seconds"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # lo stesso ciclo, cadenzato con pause
    next frame
    print "with pause 1/30 instead: " + ((msec - start) / 1000) + " seconds"

visualizzerà qualcosa di simile a

    60 frames took 2.0 seconds
    with pause 1/30 instead: 2.384 seconds

I cinque millisecondi di lavoro di ogni fotogramma vengono tolti dall'attesa nel primo ciclo e aggiunti nel secondo.

### Vedi anche

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
