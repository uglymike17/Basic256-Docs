---
title: "Il debug nell'IDE"
sidebar_label: "Il debug nell'IDE"
---

## Il debug nell'IDE

Quando un programma non fa quello che ti aspetti, il debugger dell'IDE ti permette di guardarlo mentre lavora. Esegue il programma una riga alla volta, evidenzia la riga che sta per essere eseguita e mostra ogni variabile nella finestra di osservazione variabili man mano che cambia.

### Il menu Esegui

| Comando | Tasto | Che cosa fa |
|-----------------------------------------|-------------|--------------------------------------------------------|
| Esegui | F5 | esegue il programma normalmente |
| Debug | Ctrl+F5 | avvia il programma nel debugger, fermo prima della sua prima riga |
| Passo | F11 | esegue una riga e si ferma di nuovo |
| Esegui istruzione/routine | F10 | esegue tutta la riga, con ogni GOSUB, subroutine o funzione che chiama, e si ferma sulla riga successiva |
| Esci da istruzione/routine | Maiusc+F11 | prosegue finché il GOSUB, la subroutine o la funzione in cui si trova il programma non è tornato |
| Esegui fino a | Ctrl+F11 | prosegue fino al prossimo punto di interruzione |
| Pausa | F6 | ferma un programma in esecuzione alla prossima riga che raggiunge |
| Stop | Maiusc+F5 | termina il programma |
| Rimuovi tutti i punti di interruzione | | toglie tutti i punti di interruzione dal programma |

Debug, Passo, Esegui fino a, Pausa e Stop si trovano anche sulla barra degli strumenti principale. Esegui istruzione/routine ed Esci da istruzione/routine si trovano solo nel menu Esegui.

### Punti di interruzione

Fai clic nella striscia grigia accanto al numero di una riga per mettere un punto di interruzione: compare un punto rosso, e **Esegui fino a** si ferma subito prima che quella riga venga eseguita. Fai di nuovo clic sul punto per toglierlo. I punti di interruzione si possono mettere prima di un'esecuzione e mentre il debugger è fermo, ma non durante un'esecuzione normale.

### Passo, Esegui istruzione/routine ed Esci da istruzione/routine

I tre comandi per avanzare differiscono solo in quello che fanno con un [Gosub](./gosub.md), una chiamata a una subroutine con [Call](./call.md) o una [Function](./function.md):

- **Passo** ci entra e si ferma sulla sua prima riga.
- **Esegui istruzione/routine** esegue tutta la riga, con tutto quello che chiama, e si ferma sulla riga successiva.
- **Esci da istruzione/routine** prosegue finché il GOSUB, la subroutine o la funzione in cui si trova il programma non è tornato, e si ferma di nuovo sulla riga che l'ha chiamato, così vedi che cosa succede al risultato. Si può scegliere solo quando il programma è fermo dentro uno di essi.

Come funziona: il debugger tiene il conto di quanto il programma è in profondità nelle chiamate. Ogni GOSUB, ogni CALL e ogni chiamata di funzione aggiunge uno, e ogni RETURN (o END SUBROUTINE, END FUNCTION) toglie uno; il programma principale è a profondità 0. Quando premi **Esegui istruzione/routine**, il debugger annota la profondità a cui è fermo e prosegue fino a una riga a quella profondità o meno. **Esci da istruzione/routine** prosegue fino a una riga a profondità minore. Visto che conta solo la profondità, funziona anche con una funzione che chiama sé stessa: Esegui istruzione/routine su una riga che la chiama esegue tutte le chiamate interne, quante che siano. Esegui istruzione/routine sull'ultima riga di una funzione torna alla riga che l'ha chiamata, proprio come Esci da istruzione/routine.

Tutti e due si fermano comunque su un punto di interruzione o su un errore lungo la strada, e avanzano alla velocità di debug impostata nelle preferenze, come **Esegui fino a**.

    total = 0
    for i = 1 to 3
       total = total + square(i)
    next i
    print total
    end

    function square(n)
       return n * n
    end function

Avvialo con **Debug** e premi **Passo** finché la riga 3 non è evidenziata, poi ancora una volta **Passo**: il debugger entra in square e si ferma su return n * n. Premi **Esci da istruzione/routine** ed è di nuovo sulla riga 3, dove il risultato viene sommato a total. Se invece sulla riga 3 premi **Esegui istruzione/routine**, square viene eseguita senza fermarsi e il debugger si ferma sulla riga 4.

### La finestra di osservazione variabili

**Visualizza ▸ Finestra osservazione variabili** la mostra. Ogni variabile ha una riga con tre colonne:

- **Livello - Nome**: il livello 0 è il programma principale. Le variabili di una [Function](./function.md) o di una [Subroutine](./subroutine.md) hanno livello 1, quelle di una funzione chiamata da lì livello 2, e così via; spariscono quando questa ritorna.
- **Ti**: **I** intero, **F** decimale, **S** stringa, **A** array, **M** map, **REF** una variabile passata con [Ref](./ref.md).
- **Valore**: un array mostra la sua dimensione, come [3] o [10,4], e una map quante chiavi ha; fai clic sulla freccia davanti per vederne gli elementi.

Per mantenere la finestra veloce, un array o una map mostra i suoi primi 1000 elementi, seguiti da una riga che dice quanti altri ce ne sono, e una stringa mostra i suoi primi 1000 caratteri.

Durante un'esecuzione normale la finestra non viene aggiornata. L'istruzione [VariableWatch](./variablewatch.md) vi mostra una variabile mentre il programma gira senza il debugger, cosa comoda nel ciclo di un gioco, dove andare passo passo sarebbe troppo lento.

### Velocità di debug

**Modifica ▸ Preferenze** ha un cursore **Velocità di debug** nella scheda **Utente**. Stabilisce come **Esegui fino a** procede verso un punto di interruzione. In qualunque posizione tranne l'estremo **Veloce**, evidenzia ogni riga mentre viene eseguita e attende un poco dopo ognuna, così puoi seguire il programma. All'estremo **Veloce**, **Esegui fino a** va a piena velocità e la finestra di osservazione variabili viene aggiornata quando il programma si ferma. È l'impostazione giusta quando prima di un punto di interruzione c'è molto lavoro, come disegnare un frattale.

### Pausa

**Pausa** ferma un programma in esecuzione alla prossima riga che raggiunge, sia che sia stato avviato con **Esegui** sia con **Debug**. Da lì in poi è un'esecuzione nel debugger: la finestra di osservazione variabili si riempie con tutte le variabili, e puoi andare passo passo, mettere punti di interruzione, eseguire fino a uno di essi o fermarti. È il modo più rapido per scoprire dove un programma è bloccato in un ciclo.

### Quando il programma si ferma su un errore

In un'esecuzione nel debugger un errore non termina subito il programma. Il programma si ferma sulla riga dell'errore, che viene evidenziata, e la barra di stato dice che si è fermato su un errore, così puoi prima guardare le variabili che lo hanno causato. Premi **Stop** per terminare l'esecuzione. Gli errori catturati con [Try](./try.md) o [OnError](./onerror.md) sono gestiti come sempre, e un'esecuzione normale termina ancora su un errore.

### Un programma che nasconde l'editor

Un programma può nascondere la finestra di scrittura con [EditVisible](./editvisible.md) 0. Ogni volta che il debugger si ferma, su un punto di interruzione, dopo un passo, su una pausa o su un errore, la finestra di scrittura ricompare con in vista la riga su cui si è fermato.

### File inclusi

Il debugger percorre soltanto il programma principale. Il codice di un file aggiunto con [Include](./include.md) viene eseguito senza fermarsi, anche sui suoi punti di interruzione, e una **Pausa** ha effetto quando il programma torna nel programma principale.

### Esempio

Questo programma dovrebbe stampare la media di cinque voti, 79.8, ma stampa 17.6:

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Avvialo con **Debug** e premi **Passo** qualche volta guardando total nella finestra di osservazione variabili. A ogni giro del ciclo la riga 3 rimette total a 0, quindi alla fine contiene solo l'ultimo voto, e 88 / 5 fa 17.6. Spostare total = 0 sopra il for risolve il problema.

### Vedi anche

[Opzioni della riga di comando](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Disponibilità

La pausa, l'arresto su un errore, Esegui fino a a piena velocità, la ricomparsa dell'editor quando il debugger si ferma, Esegui istruzione/routine ed Esci da istruzione/routine fanno parte del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256) e sono stati aggiunti in BASIC-256 2.3.3.
