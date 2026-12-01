---
title: "Key"
sidebar_label: "Key"
---

## Key (Funzione)

### Formato

key\
key()\
key([ottieniUnicode](./booleanexpressions.md))

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce subito un valore intero corrispondente al tasto della tastiera premuto in quel momento (se l'argomento è omesso o falso), oppure il numero del carattere Unicode se l'argomento è vero. Se nessun tasto è stato premuto dall'ultima chiamata della funzione **key**, viene restituito il numero zero (0).

In modalità Unicode la funzione key non restituisce tasti come backspace, Esc, frecce, Maiusc, Alt o Ctrl. Restituisce le lettere maiuscole e minuscole.

### Nota

    if key = 47 then print key

non dà il risultato desiderato, perché chiama key due volte di seguito, e ogni volta restituisce un valore diverso. Questo codice fa quello che vuoi:

    a = key
    if a = 47 then print a

### Elenco parziale dei tasti

|  |  |  |  |  |  |  |  |
|----|----|----|----|----|----|----|----|
| ESC=16777216 | Spazio=32 |  |  |  |  |  |  |
| 0=48 | 1=49 | 2=50 | 3=51 | 4=52 | 5=53 | 6=54 | 7=55 |
| 8=56 | 9=57 |  |  |  |  |  |  |
| A=65 | B=66 | C=67 | D=68 | E=69 | F=70 | G=71 | H=72 |
| I=73 | J=74 | K=75 | L=76 | M=77 | N=78 | O=79 | P=80 |
| Q=81 | R=82 | S=83 | T=84 | U=85 | V=86 | W=87 | X=88 |
| Y=89 | Z=90 |  |  |  |  |  |  |
| Freccia giù=16777237 | Freccia su=16777235 | Freccia sinistra=16777234 | Freccia destra=16777236 |  |  |  |  |

[Clicca qui per l'elenco completo dei valori dei tasti](https://doc.qt.io/qt-6/qt.html#Key-enum)

### Esempio

    #premi dei tasti qualsiasi
    loop:
    pause 1
    a = key
    print a+"  "+chr(a)
    goto loop

### Esempio

    # legge lettere unicode finché non premi Ctrl+X
    while true
        k = key(true)
        if k <> 0 then
            print k, chr(k)
            if k = 24 then exit while
        endif
        pause .1
    end while

### Vedi anche

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Cronologia

|          |                                           |
|----------|-------------------------------------------|
| 2.0.0.11 | Aggiunto l’argomento facoltativo per i caratteri Unicode |
