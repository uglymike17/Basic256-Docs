---
title: "Opzioni della riga di comando"
sidebar_label: "Opzioni della riga di comando"
---

## Opzioni della riga di comando

### Descrizione

Quando esegui BASIC256 dalla riga di comando (shell o cmd) puoi indicare delle opzioni che cambiano l'interfaccia utente (UI) e il suo comportamento. Le opzioni sono elencate nella tabella qui sotto. Ogni opzione ha una forma breve e una o più forme lunghe; entrambe fanno esattamente la stessa cosa.

|  |  |
|----|----|
| Opzione | Descrizione/Uso |
| -h, --help | Mostra l'elenco delle opzioni ed esce. Su Windows -? fa lo stesso. |
| --help-all | Come --help, ma elenca anche le opzioni che Qt stesso riconosce. |
| -v, --version | Mostra la versione di BASIC256 ed esce. |
| -l, --lang, --language *lingua* | Imposta la lingua/impostazione locale. Ci sono traduzioni per “de”, “en”, “es”, “fr”, “it”, “nl”, “pt” e “ru”. Un'impostazione locale che indica una regione, come “it_CH”, ripiega sulla parte della lingua. Senza questa opzione viene usata l'impostazione locale del sistema. |
| -r, --run | Carica ed esegue il programma mostrando il codice e permettendo all'utente di rieseguirlo. |
| -a, --app, --application | Carica ed esegue il programma in modalità applicazione, chiudendo BASIC-256 quando il programma termina. |
| -g, --graph | Carica ed esegue il programma mostrando solo la finestra Output grafica. |
| -t, --text | Carica ed esegue il programma mostrando solo la finestra Output testo. |
| -f, --full | Con -r, -a, -g o -t: ridimensiona la finestra a tutto lo schermo disponibile. Da sola viene ignorata. |
| -s, --silent | Esegue il programma senza alcuna interfaccia grafica. L'output di PRINT va sullo standard output, gli errori sullo standard error, e il codice di uscita del processo indica se il programma è riuscito. Richiede un nome di file e non può essere combinata con -r, -a, -g o -t. |

Sulla riga di comando si può anche indicare il nome di un programma BASIC256, ma deve terminare con l'estensione <u>*.kbs*</u>. Il file verrà caricato nella finestra di scrittura ed eseguito automaticamente se è indicata anche l'opzione -r.

Le opzioni -a, -g e -t sono quelle da usare per eseguire un programma come un'applicazione, senza mostrare il codice. Tieni presente che le istruzioni [GraphVisible](./graphvisible.md), [EditVisible](./editvisible.md) e [OutputVisible](./outputvisible.md) dentro un programma vengono eseguite mentre esso gira, quindi un programma può far ricomparire una finestra che l'opzione aveva nascosto.

Senza un nome di file da eseguire, -r, -a, -g e -t vengono ignorate e si apre il normale IDE. -s è più rigida: segnala il problema sullo standard error e termina con codice di uscita 1, che è anche ciò che accade quando il file non può essere caricato o il programma termina con un errore. Un programma che arriva alla fine esce con codice 0.

Su Windows BASIC256 è un programma a finestre e non un programma da console. Scrive l'output di --help e --version, e i messaggi e l'output di PRINT di -s, nella console da cui è stato avviato; se viene avviato da Esplora risorse o da un collegamento, quella console non c'è e il testo non va da nessuna parte.

### Esempio

    basic256 -r hello.kbs

    basic256 -g -f Mandelbrot-256.kbs

    basic256 -s makeindex.kbs > index.txt

esegue un programma nell'IDE, poi riempie lo schermo con la sola grafica di un programma e infine esegue un programma senza nessuna finestra, salvando in un file ciò che stampa.

### Vedi anche

[EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md), [OutputVisible](./outputvisible.md)

### Cronologia

|            |                     |
|------------|---------------------|
| 0.9.6.67 | Nuovo in questa versione |
| 1.99.99.55 | Aggiunta l’opzione -a |
| 2.1 | Aggiunte le opzioni -g, -t, -f e -s, e documentate --help, --version e le forme lunghe delle opzioni più vecchie |
