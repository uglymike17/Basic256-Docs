---
title: "Permessi su file e cartelle"
sidebar_label: "Permessi sui file"
---

## Permessi su file e cartelle

### Descrizione

I programmi BASIC-256 vengono condivisi, scaricati e passati di mano in mano, e spesso li esegue qualcuno che non li ha scritti e non li ha letti. Perché un programma non possa, senza che nessuno se ne accorga, danneggiare, cancellare o leggere file in altri punti del computer, ogni istruzione che indica un file o una cartella viene controllata prima di essere eseguita.

**Un programma può usare liberamente la propria cartella.** La cartella da cui il programma è stato caricato, e tutte le cartelle sotto di essa, appartengono al programma. Creare, leggere, scrivere e cancellare file lì avviene senza domande. La maggior parte dei programmi non tocca mai nient'altro e non ne è minimamente toccata.

Quando il programma viene eseguito dall'IDE, quella cartella è quella in cui è salvato il file del programma. Quando viene eseguito dalla riga di comando, è la cartella in cui ti trovavi quando hai avviato BASIC-256.

**Tutto ciò che sta fuori da quella cartella è una decisione dell'utente**, non del programma.

### Istruzioni che vengono controllate

| Istruzione | Che cosa viene controllato |
|----|----|
| [Open](./open.md), [Openb](./open.md) | il file che viene aperto |
| [Kill](./kill.md) | il file che viene cancellato |
| [MkDir](./mkdir.md) | la cartella che viene creata |
| [ImgSave](./imgsave.md) | il file immagine che viene scritto |
| [DbOpen](./dbopen.md) | il file di database che viene aperto |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | il file indicato da un'istruzione `ATTACH DATABASE` o `VACUUM INTO` |

### Istruzioni che non vengono controllate

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md), [Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md), [Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) e [Size](./size.md) **non** vengono controllate a parte. Lavorano tutte su un file che [Open](./open.md) ha già aperto, e la decisione è stata presa in quel momento. A un programma che scrive diecimila righe viene chiesto al massimo una volta, quando apre il file.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) e [Changedir](./changedir.md) non leggono né modificano il contenuto di alcun file e non vengono controllate.

### Come viene chiesto il permesso

Quando è in esecuzione nell'IDE, un programma che cerca di uscire dalla propria cartella fa comparire una finestra con il percorso completo che sta cercando di usare e tre possibili risposte:

| Risposta | Significato |
|----|----|
| Non consentire (Don't allow) | L'istruzione fallisce con un errore. È la scelta predefinita se la finestra viene chiusa. |
| Consenti una volta (Allow once) | Questa istruzione va avanti. La prossima chiederà di nuovo. |
| Consenti per questa esecuzione (Allow for this run) | Non viene chiesto più nulla finché il programma non si ferma. |

Qui non c'è di proposito un “non chiedere più”: la risposta più ampia offerta finisce quando finisce il programma.

Una risposta duratura si imposta nelle **Preferenze**, nella scheda Avanzate, alla voce *Consenti file fuori dalla cartella del programma*:

| Impostazione | Significato |
|----|----|
| Non consentire | Uscire dalla cartella fallisce sempre. |
| Chiedi conferma all'utente | Compare la finestra descritta sopra. È l'impostazione predefinita. |
| Consenti | Nessun controllo; si può usare qualunque file del computer. |

Le Preferenze possono essere protette da una password, così una scuola o un genitore può impostare questa scelta una volta e bloccarla.

Con un'esecuzione dalla riga di comando con `-s` o `--silent` non c'è nessuno a cui chiedere, quindi un programma che esce dalla propria cartella viene rifiutato.

Nella versione per il browser non c'è alcun controllo. I file che un programma vede lì sono privati del browser e di quella pagina, e non possono comunque raggiungere il resto del computer.

### Cose da sapere

**[Changedir](./changedir.md) non sposta il confine.** La cartella che un programma può usare viene fissata all'avvio del programma. `changedir` cambia la directory di lavoro, quindi un semplice nome di file verrà cercato altrove, ma l'area che il programma può usare non la segue.

**I percorsi vengono risolti prima di essere controllati.** `"../../wages.txt"` viene risolto nel file reale che indica, e così i collegamenti e i link simbolici. Un percorso che esce dalla cartella e vi rientra — per esempio `"pictures/../notes.txt"` — è dentro la cartella ed è consentito.

**Un file scelto dall'utente è già consentito.** Quando un percorso arriva da [OpenFileDialog o SaveFileDialog](./opensavefiledialog.md), l'utente ha scelto quel file di persona, quindi non viene chiesto altro anche se si trova in un altro punto del computer. È il modo ordinato per far lavorare un programma su un file fuori dalla propria cartella.

**Un rifiuto è un errore che il programma può intercettare.** È `ERROR_PERMISSION`, numero 46, *You do not have permission to use this statement/function*, e il messaggio indica il percorso. Un programma a cui potrebbe ragionevolmente essere detto di no può mettere l'istruzione in un blocco [Try / Catch](./try.md) e andare avanti.

### Database

[DbOpen](./dbopen.md) viene controllata, ma questo copre solo il primo file. A SQLite si può chiedere di aprire altri file da una connessione già aperta, quindi il file indicato da `ATTACH DATABASE` o da `VACUUM INTO` viene controllato allo stesso modo. Collegare un secondo database accanto al programma funziona come sempre; collegarne uno altrove viene rifiutato.

Due forme vengono rifiutate subito invece di essere controllate, perché non si può sapere in anticipo che cosa farebbero: un nome scritto come URI `file:`, che porta con sé le proprie impostazioni, e un nome costruito con un'espressione invece di essere scritto come testo. `ATTACH DATABASE ':memory:'` non ha bisogno di un file ed è sempre consentito.

### Eliminare cartelle

Non esiste un'istruzione `rmdir`. Per eliminare una cartella, usa l'istruzione [System](./system.md) per eseguire il comando che il sistema operativo offre a questo scopo; quell'istruzione è regolata a parte da *Consenti l'istruzione SYSTEM* nelle Preferenze ed è disattivata per impostazione predefinita. Su Windows `rmdir` fa parte dell'interprete dei comandi e non è un programma a sé, quindi va eseguito come `system "cmd /c rmdir myfolder"`.

### Rete

[NetListen](./netlisten.md) accetta connessioni solo da questo computer, a meno che non lo si cambi nelle Preferenze. Vedi quella pagina.

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

Introdotto dopo la versione 2.2.0.
