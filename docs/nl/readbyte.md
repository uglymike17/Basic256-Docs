---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Functie)

### Formaat

**readbyte**\
**readbyte** ( )\
**readbyte** ( [open_file_number](./integerexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Leest de volgende byte (8 bits) uit een open bestand en geeft die terug als een getal van 0 tot 255. Geef je geen bestandsnummer op, dan wordt bestandsnummer nul (0) gebruikt.\
Open het bestand met de opdracht [Openb](./open.md), zodat er geen ASCII CR/LF-omzetting gebeurt.\
Lees je een seriële poort die met [OpenSerial](./openserial.md) geopend werd, dan wordt er nooit iets omgezet. Daarnaast krijg je -1 terug als er geen gegevens in de ontvangstbuffer zaten.

### Voorbeeld

    cls
    f$ = "binary.dat"

    print "nieuw bestand"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "openen en lezen"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "naar positie 10 en lezen"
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

toont iets als

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165 

### Zie ook

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Geschiedenis

|         |                          |
|---------|--------------------------|
| 1.1.4.0 | Seriële poort toegevoegd |
