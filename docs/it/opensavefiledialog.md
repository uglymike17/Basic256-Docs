---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Funzione) e SaveFileDialog (Funzione)

### Formato

**openfiledialog** ( [messaggio](./stringexpressions.md), [percorso](./stringexpressions.md), [filtro](./stringexpressions.md) )\
**savefiledialog** ( [messaggio](./stringexpressions.md), [percorso](./stringexpressions.md), [filtro](./stringexpressions.md) )

restituisce [nome_file](./stringexpressions.md), oppure “” se non è stato scelto nessun file.

### Descrizione

Mostra una finestra di dialogo di sistema che permette all'utente di scegliere un file esistente (apri/salva) o un nuovo nome di file (salva). La funzione ha tre parametri: 1) un messaggio mostrato in cima alla finestra di dialogo, 2) il percorso o il nome di file in cui si apre la finestra, e 3) una stringa con i filtri per tipi di file specifici.

Se il percorso è la stringa vuota ’’ viene aperta la cartella corrente. I filtri si indicano nel formato “nome (\*.ext \*.ext…)”; se vuoi più filtri devi separarli con due punti e virgola (;;).

#### - Esempio

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### Permessi

Un percorso restituito da una di queste funzioni è stato scelto dall'utente, e può poi essere aperto senza altre domande anche se si trova fuori dalla cartella del programma. È il modo ordinato per far lavorare un programma su un file in un altro punto del computer. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Nuovo nella versione

2.0.0.6
