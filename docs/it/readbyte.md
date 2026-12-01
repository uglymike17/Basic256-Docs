---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Funzione)

### Formato

**readbyte**\
**readbyte** ( )\
**readbyte** ( [numero_file_aperto](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Legge e restituisce il byte successivo (8 bit) di un file aperto, come numero da 0 a 255. Se il numero di file non è indicato, viene usato il numero di file zero (0).\
Il file dovrebbe essere aperto con l'istruzione [Openb](./open.md), così non avviene la conversione ASCII di CR/LF.\
Se stai leggendo una porta seriale aperta con [OpenSerial](./openserial.md) non avviene alcuna conversione. Inoltre viene restituito -1 se nel buffer di ricezione non ci sono dati.

### Esempio

    cls
    f$ = "binary.dat"

    print "new file"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "open and read"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "position to 10 and read"
    seek 10
    while not eof
       print readbyte()+" ";
    end while
    print

    close

    end

    function r()
       r = int(rand*256)
    end function

visualizzerà qualcosa come

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|         |                   |
|---------|-------------------|
| 1.1.4.0 | Aggiunta la porta seriale |
