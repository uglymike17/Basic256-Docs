---
title: "System"
sidebar_label: "System"
---

## System (Istruzione)

### Formato

**system** [espressione](./expressions.md)\
**system** ( [espressione](./expressions.md) )

### Descrizione

Esegue un comando o un altro programma e aspetta che sia terminato. ATTENZIONE: questa istruzione può essere molto pericolosa. Usala solo se sai quello che fai.

Il programma indicato per primo nella stringa viene avviato direttamente, con il resto della stringa come argomenti. Non viene aperta nessuna finestra di terminale e non viene usato nessun interprete dei comandi, e qualunque cosa il comando stampi viene scartata. I comandi che fanno parte di un interprete dei comandi invece di essere programmi a sé — **dir**, **copy** e **del** su Windows — richiedono che l'interprete sia indicato: system "cmd /c dir > files.txt" scrive l'elenco dei file in files.txt, mentre system "dir" non fa nulla, senza avvisare.

L'istruzione è disattivata a meno che Preferenze/Avanzate/“Consenti l'istruzione SYSTEM” non la permetta. Con **Non consentire**, l'impostazione predefinita, ferma il programma con l'errore “You do not have permission to use this statement/function.” Con **Chiedi conferma all'utente**, BASIC256 mostra il comando e chiede prima; un programma eseguito con --silent non può ricevere la domanda e viene rifiutato. **Consenti** esegue ogni comando senza chiedere.

### Esempio

    system "notepad"
    print "Notepad has been closed."

Su Windows apre il Blocco note e stampa il messaggio quando il Blocco note viene chiuso.

### Vedi anche

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.5h | Nuovo in questa versione |
