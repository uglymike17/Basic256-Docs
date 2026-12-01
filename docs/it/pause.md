---
title: "Pause"
sidebar_label: "Pause"
---

## Pause (Istruzione)

### Formato

**pause** [espressione_numerica](./numericexpressions.md)\
**pause** ([espressione_numerica](./numericexpressions.md))

### Descrizione

Sospende l'esecuzione per il numero di secondi indicato. Il numero di secondi può essere decimale, quindi è possibile una precisione inferiore al secondo.

L'attesa è misurata fino a un istante preciso, quindi **pause** non torna mai in anticipo ed è precisa a circa un millisecondo. Nessun computer dorme in modo esatto — una macchina occupata può sempre restituire il controllo al programma un po' in ritardo — ma il ritardo non si accumula in una serie di pause, perché ognuna è cronometrata da quando è iniziata e non da quando è finita la precedente.

Una pausa di zero o meno non fa niente. Viene rispettata qualunque durata fino a un giorno.

Premere il pulsante Stop ferma subito un programma che sta aspettando in una **pause**, invece che allo scadere della pausa.

Per dare il ritmo a un ciclo di disegno usa [FrameRate](./framerate.md) invece di **pause**. **pause** aspetta *per* un certo tempo, quindi un ciclo che termina con **pause** 1/60 impiega il disegno di un fotogramma *più* un sessantesimo di secondo e gira sempre a meno di sessanta fotogrammi al secondo. [FrameRate](./framerate.md) aspetta *fino a* quando è ora del fotogramma successivo, il che tiene conto del tempo di disegno.

### Esempio

    print "Starting the wait"
    pause 0.5
    print "Half a second later"

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [FrameRate](./framerate.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Msec](./msec.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                                                                       |
|---------|-----------------------------------------------------------------------|
| 2.2 | Attende fino a un istante preciso, quindi non dura più meno del previsto, e il pulsante Stop la interrompe. |
