---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (Función)

### Formato

**readbyte**\
**readbyte** ( )\
**readbyte** ( [número_de_archivo_abierto](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Lee y devuelve el siguiente byte (8 bits) de un archivo abierto, como un número de 0 a 255. Si no se indica el número de archivo, se usa el número cero (0).\
El archivo debe abrirse con la instrucción [Openb](./open.md) para que no se haga la conversión ASCII de CR/LF.\
Si estás leyendo un puerto serie abierto con [OpenSerial](./openserial.md), no se hace ninguna conversión. Además, se devuelve -1 si no había datos en el búfer de recepción.

### Ejemplo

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

mostrará algo parecido a

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165 
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165 

### Véase también

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historial

|         |                                  |
|---------|----------------------------------|
| 1.1.4.0 | Se añadió el puerto serie        |
