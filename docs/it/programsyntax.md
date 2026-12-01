---
title: "Sintassi dei programmi"
sidebar_label: "Sintassi dei programmi"
---

## Sintassi dei programmi

Un programma BASIC256 è un elenco di istruzioni, di solito una per riga, eseguite dall'alto in basso finché il programma non arriva a [end](./end.md) o supera l'ultima riga. Le righe vuote sono ammesse e vengono ignorate.

Questa pagina tratta la punteggiatura e le regole sulle righe del linguaggio e — cosa più utile se conosci già un altro BASIC — i pochi punti in cui BASIC256 fa le cose in modo diverso. I commenti, le [map](#maps-associative-arrays) e il [colore](#color-pen-and-brush) sono quelli che con più probabilità ti sorprenderanno. Quando un argomento ha una propria pagina di riferimento, c'è un collegamento.

## Commenti

Un commento è testo che l'interprete ignora. Lo si inizia con `#` o con [rem](./rem.md) e arriva fino alla fine della riga.

    # tutta questa riga è un commento
    rem anche questa
    print "hello"      # un commento può seguire un'istruzione
    print "world"      : rem  ...o venire dopo un ":" così

Due cose mettono in difficoltà chi arriva da altri dialetti BASIC:

- **L'apostrofo `'` *non* è un commento.** In BASIC256 è un secondo modo di scrivere una stringa, quindi `'abc'` è esattamente lo stesso valore di `"abc"`. Se scrivi `x = 5  ' set x` aspettandoti un commento, il testo del tipo `' set x '` viene letto come stringa, non ignorato. Usa `#`.
- **Neanche `//` è un commento.** BASIC256 riconosce solo `#` e `rem`.

## Istruzioni, righe e istruzioni composte

Normalmente ogni istruzione sta sulla propria riga. Puoi però mettere più istruzioni su una riga separandole con `:` (due punti). Questa si chiama *istruzione composta*.

    total = 0 : for t = 1 to 10 : total = total + t : next t : print total

`?` è un'abbreviazione di [print](./print.md), comoda nelle righe composte e nei test veloci:

    ? "x is " ; x        # come: print "x is " ; x

Fai attenzione a mescolare un [if](./if.md) su una riga in una riga composta. La forma su una riga `if condizione then istruzione` tratta il resto della riga come parte del *then*, quindi le istruzioni che volevi eseguire sempre dopo un `:` possono finire dentro l'`if`. Nel dubbio usa la forma a blocco su righe separate:

    if score > 100 then
        print "you win"
    end if

## Etichette

Una riga può iniziare con un'*etichetta*: un nome seguito subito (senza spazio) dai due punti. Le etichette sono la destinazione di [goto](./goto.md), [gosub](./gosub.md) e [onerror](./onerror.md). A differenza dei BASIC classici, BASIC256 **non ha numeri di riga** — si dà un nome ai punti in cui si vuole saltare. I nomi delle etichette distinguono maiuscole e minuscole.

    print "before"
    gosub display
    print "after"
    end

    display:  print "in the subroutine"
    return

## Map (array associativi) {#maps-associative-arrays}

È la differenza che più facilmente coglie di sorpresa chi arriva da altri linguaggi. In molti linguaggi `map` significa “applica una funzione a ogni elemento di una lista”. In BASIC256 [map](./map.md) è un'**istruzione che dichiara un array associativo** — un dizionario/tabella hash i cui elementi si cercano con una chiave *stringa* invece che con un indice numerico.

Dichiara la variabile con `map`, poi assegna e leggi gli elementi con un indice stringa:

    map ages
    ages["alice"] = 30
    ages["bob"]   = 42

    print ages["alice"]        # 30
    print length(ages)         # numero di chiavi -> 2

Scorrila con [for each](./foreach.md). La variabile del ciclo riceve ogni **chiave**, e le chiavi vengono visitate in ordine:

    for each name in ages
        print name + " is " + ages[name]
    next name

Una chiave mai impostata è *non assegnata*; controllala con [assigned](./assigned.md) o [typeof](./typeof.md), e rimuovi una chiave con `unassign`:

    if assigned(ages["carol"]) then print ages["carol"]
    unassign ages["bob"]

Tieni distinti i due tipi di collezione: un array normale creato con [dim](./dim.md) è indicizzato con interi a partire da 0, mentre una `map` è indicizzata con stringhe. (Entrambi accettano `[?]` per chiederne la dimensione — vedi [più sotto](#other-differences-at-a-glance).)

## Colore (penna e pennello) {#color-pen-and-brush}

L'istruzione [color](./color.md) di BASIC256 è più ricca del `COLOR primo_piano, sfondo` in modalità testo dei BASIC più vecchi, che sceglieva da una piccola tavolozza fissa. Qui `color` imposta la **penna** grafica (il contorno delle forme e il colore di punti e linee) e il **pennello** (il riempimento delle forme chiuse) su tutta la gamma ARGB a 32 bit.

- **Un valore imposta entrambi**, penna e pennello, a quel colore.
- **Due valori li impostano separatamente**: `color penna, pennello`.

Un colore si può indicare in sei modi:

1. una costante del linguaggio come `RED`, `DARKBLUE`, `WHITE` o `CLEAR`, scritta senza virgolette;
2. un valore ARGB intero, dove il valore compatto è `((a * 256 + r) * 256 + g) * 256 + b` e ogni componente va da 0 a 255 (`a` = 0 trasparente … 255 opaco);
3. la funzione [rgb](./rgb.md) con 3 o 4 numeri, per esempio `rgb(255, 160, 160)`;
4. la funzione [hsv](./hsv.md) con 3 o 4 numeri — tonalità da 0 a 360, poi saturazione, valore e l'alfa facoltativo come percentuali da 0 a 100 — per esempio `hsv(30, 80, 100)`;
5. una stringa con un nome di colore SVG come `"firebrick"` o `"papayawhip"`;
6. una stringa esadecimale, `"#rrggbb"` o `"#aarrggbb"`, per esempio `"#fab856"`.

**Le costanti si scrivono senza virgolette, i nomi SVG sono stringhe.** Solo le costanti del linguaggio del punto 1 si scrivono come parole semplici. Un nome di colore SVG è una *stringa* e va tra virgolette doppie:

    color red            # costante del linguaggio -- senza virgolette
    color "firebrick"    # nome di colore SVG -- virgolette obbligatorie

Dimenticare le virgolette non è un errore di sintassi, ed è questo che rende lo sbaglio facile da non notare: `color firebrick` legge `firebrick` come nome di una *variabile* invece che come colore, quindi il programma va avanti senza impostare il colore che volevi.

    clg
    color rgb(128, 128, 128)
    rect 0, 0, graphwidth, graphheight

    penwidth 5
    color green, red             # contorno verde, riempimento rosso
    circle 100, 100, 50

    color "firebrick", "#fab856" # nome SVG + stringa esadecimale
    rect 150, 150, 100, 100

    color hsv(200, 60, 90)       # tonalità 200 sulla ruota: un azzurro cielo
    circle 70, 230, 40

    color "papayawhip", "clear"  # pennello CLEAR -> non riempito
    rect 175, 175, 100, 100

`CLEAR` è speciale: un pennello `CLEAR` disegna una forma non riempita, e impostare **sia** la penna sia il pennello a `CLEAR` cancella i pixel rendendoli trasparenti — utile per costruire gli sprite. Usa [getcolor](./getcolor.md) e [getbrushcolor](./getbrushcolor.md) per rileggere i valori correnti.

**Forma obsoleta.** La vecchia istruzione a tre numeri `color r, g, b` è obsoleta e dà un avviso del compilatore. Scrivi invece `color rgb(r, g, b)`.

## Altre differenze in breve {#other-differences-at-a-glance}

Per chi arriva da un altro BASIC, gli altri punti da sapere:

- **Niente numeri di riga.** Il controllo del flusso usa etichette con [goto](./goto.md)/[gosub](./gosub.md), e istruzioni strutturate come [for](./for.md) e [if](./if.md).
- **Le variabili stringa terminano con `$`** (`name$`), e i nomi delle variabili **distinguono maiuscole e minuscole**.
- **Le stringhe letterali** si possono scrivere tra virgolette doppie *o* singole: `"text"` e `'text'` sono la stessa cosa.
- **Gli interi letterali** si possono scrivere in binario (`0b1110`), ottale (`0o177`) o esadecimale (`0xff`) oltre che in decimale.
- **`?` significa `print`**, e **`array[?]`** dà il numero di elementi di un array o di una map — con `array[?,]` per il numero di righe e `array[,?]` per il numero di colonne di un array bidimensionale.

## Vedi anche

[Rem](./rem.md), [Print](./print.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Map](./map.md), [Dim](./dim.md), [Color](./color.md), [Rgb](./rgb.md), [Hsv](./hsv.md), [Variabili](./variables.md)
