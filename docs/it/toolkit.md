---
title: "Toolkit per interfacce grafiche"
sidebar_label: "Toolkit per interfacce grafiche"
---

## Toolkit per interfacce grafiche

`toolkit.kbs` è un [modulo](./modules.md) fornito con BASIC-256. Disegna nella finestra grafica elementi di interfaccia in stile classico — pulsanti, caselle di controllo, pulsanti di opzione, cursori, caselle numeriche, schede, riquadri di gruppo, campi di disegno e campi di testo su una riga — così un programma può offrire un pannello di controllo familiare invece di chiedere all'utente di scrivere numeri in [Input](./input.md).

Lo includi in un programma con una sola riga:

    include "toolkit.kbs"

Ogni routine che aggiunge inizia con `tk_`, così il vocabolario del toolkit non si scontra mai con quello del linguaggio, del tuo programma o di un altro modulo (vedi [perché ogni nome ha un prefisso](./modules.md#why-every-name-has-a-prefix)). Poiché è un modulo e non fa parte del linguaggio, questi nomi esistono solo nei programmi che includono il file. `call tk_help()` stampa nella finestra di testo un riassunto di tutte le routine.

### Come funziona: disegnare, poi verificare il clic

Il toolkit **non ricorda nulla**. Non ha variabili globali né un elenco degli elementi sullo schermo: ogni routine disegna un elemento nel punto che indichi, nello stato che indichi, e termina. È il tuo programma a tenere i valori — se una casella è spuntata, dove si trova un cursore, che cosa contiene un campo di testo — nelle sue variabili, e a ridisegnare un elemento quando il suo valore cambia.

Quasi ogni elemento è quindi una coppia:

- una **subroutine di disegno**, chiamata con `call`, che dipinge l'elemento: `tk_button`, `tk_checkbox`, `tk_slider`, …
- una **funzione di verifica**, che riceve la stessa posizione e un punto del mouse e dice se quel punto è sull'elemento: `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Un programma con il toolkit è quindi un ciclo che aspetta un clic con [ClickB](./clickb.md), chiede a ogni elemento a turno se il clic ([ClickX](./clickx.md), [ClickY](./clicky.md)) è caduto su di esso, aggiorna la variabile corrispondente e ridisegna quell'elemento. Dato che la funzione di verifica riceve gli stessi argomenti della routine di disegno, conviene tenere la posizione di ogni elemento in variabili invece di ripetere i numeri.

### Gli elementi in breve

| Disegno | Verifica | Elemento |
|------|----------|---------|
| `tk_button(x, y, w, h, caption$, state)` | `tk_buttonhit(x, y, w, h, px, py)` | pulsante |
| `tk_checkbox(x, y, caption$, state)` | `tk_checkhit(x, y, caption$, px, py)` | casella di controllo con etichetta |
| `tk_radio(x, y, caption$, state)` | `tk_radiohit(x, y, caption$, px, py)` | pulsante di opzione con etichetta |
| `tk_slider(x, y, len, orient, value, maxval, bg)` | `tk_sliderhit(x, y, len, orient, px, py)` | cursore (slider) |
| `tk_spinner(x, y, w, h, caption$, state)` | `tk_spinhit(x, y, w, h, px, py)` | casella numerica con frecce su/giù |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)` | `tk_tabhit(x, y, w, h, captions$, px, py)` | fila di schede e pagina |
| `tk_textfield(x, y, w, h, text$, caret, state)` | `tk_texthit(x, y, w, h, px, py)` | campo di modifica su una riga |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | campo incassato (o griglia di campi) su cui disegnare |
| `tk_grouper(x, y, w, h, caption$)` | — | riquadro di gruppo o linea di separazione |

Tutte le routine di disegno sono subroutine, chiamate con `call`; le verifiche sono funzioni. Ogni routine chiama da sé [Refresh](./refresh.md), quindi il toolkit funziona con [FastGraphics](./fastgraphics.md) attivo — la scelta abituale, perché evita lo sfarfallio dello schermo mentre gli elementi vengono ridisegnati.

### Pulsanti

`call tk_button(x, y, w, h, caption$, state)` disegna un pulsante con l'angolo in alto a sinistra in (*x*, *y*). La scritta è centrata, con il carattere più grande fino a 12 punti che ci sta.

| state | Pulsante |
|-------|--------|
| 0 | in rilievo (normale) |
| 1 | incassato (tenuto premuto) |
| 2 | animazione del clic: incassato, una breve pausa, di nuovo in rilievo |
| 3 | disattivato: in rilievo, con la scritta grigia in rilievo |

Lo stato 2 è quello da usare quando un pulsante è stato cliccato — dà all'utente l'effetto di premere e rilasciare con una sola chiamata. `tk_buttonhit(x, y, w, h, px, py)` è vero quando (*px*, *py*) è sul pulsante.

### Caselle di controllo e pulsanti di opzione

`call tk_checkbox(x, y, caption$, state)` disegna una casella di 13 × 13 in (*x*, *y*) con la sua etichetta a destra; `call tk_radio(x, y, caption$, state)` disegna allo stesso modo un cerchio di 12 × 12. Entrambi accettano gli stessi stati:

| state | Casella di controllo | Pulsante di opzione |
|-------|----------|--------------|
| 0 | non spuntata | non selezionato |
| 1 | spuntata | selezionato |
| 2 | disattivata, non spuntata | disattivato, non selezionato |
| 3 | disattivata, spuntata | disattivato, selezionato |

`tk_checkhit` e `tk_radiohit` sono veri quando il punto è sulla casella **o sulla sua etichetta**, come nella maggior parte dei programmi per computer, così l'utente non deve mirare al quadratino.

Il toolkit non raggruppa per te i pulsanti di opzione: un gruppo di opzioni è un ciclo nel tuo programma. Tieni le scritte in un array e l'indice di quella selezionata in una variabile; quando un clic cade su un altro pulsante, ridisegna quello vecchio con stato 0 e quello nuovo con stato 1. L'[esempio](#example) qui sotto fa proprio così.

### Cursori

`call tk_slider(x, y, len, orient, value, maxval, bg)` disegna una guida incassata con un cursore in rilievo nella posizione di *value*.

| Argomento | Significato |
|----------|---------|
| *x*, *y* | inizio della guida, sulla sua linea centrale — l'estremo sinistro di un cursore orizzontale, l'estremo superiore di uno verticale |
| *len* | lunghezza della guida in pixel |
| *orient* | 1 = orizzontale (0 a sinistra), 0 = verticale (0 in alto) |
| *value* | valore corrente, da 0 a *maxval* (i valori fuori intervallo vengono limitati) |
| *maxval* | valore massimo; *len* = *maxval* + 1 dà un pixel per passo |
| *bg* | colore di sfondo, usato per cancellare il vecchio cursore |

Il cursore occupa 21 pixel di traverso alla guida e *len* + 10 lungo di essa. `tk_sliderhit(x, y, len, orient, px, py)` è vero in qualunque punto di quell'area, e `tk_sliderval(x, y, len, orient, maxval, px, py)` trasforma una posizione del mouse in un valore. Per un cursore che segue il mouse mentre viene trascinato, controlla [MouseB](./mouseb.md), [MouseX](./mousex.md) e [MouseY](./mousey.md) invece delle funzioni di clic.

### Caselle numeriche

`call tk_spinner(x, y, w, h, caption$, state)` disegna un campo incassato con i pulsanti a freccia su e giù dentro il bordo destro. Il campo mostra *caption$*, che formatti tu, così la stessa routine serve per numeri, mesi, nomi o qualunque altra cosa si scorra un passo alla volta.

| state | Casella numerica |
|-------|--------------|
| 0 | normale |
| 1 | pulsante su premuto |
| 2 | pulsante giù premuto |
| 3 | disattivata |

`tk_spinhit(x, y, w, h, px, py)` restituisce 1 sul pulsante su, -1 sul pulsante giù e 0 in qualunque altro punto — la direzione stessa del passo, quindi `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` è tutta l'aritmetica che serve.

### Schede

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` disegna una fila di schede larga *w* e alta *h* in (*x*, *y*). Le scritte si danno in una sola stringa separate da `|`, come `"General|Colours|Advanced"`, e le schede si dividono la larghezza in parti uguali. *active* è l'indice della scheda selezionata, contando da 0. Quando *pageh* è maggiore di 0 viene disegnata sotto le schede una pagina in rilievo alta *pageh*, che cancella anche ciò che mostrava la pagina precedente; con 0 viene disegnata solo la fila di schede.

`tk_tabhit(x, y, w, h, captions$, px, py)` restituisce l'indice della scheda sotto il punto, o -1. Su una nuova scheda, ridisegna con il nuovo *active* e poi disegna il contenuto di quella pagina.

### Campi di testo

`call tk_textfield(x, y, w, h, text$, caret, state)` disegna un campo di modifica su una riga che mostra *text$*. *caret* è la posizione del cursore di inserimento come indice di carattere, da 0 (prima del primo carattere) alla lunghezza del testo.

| state | Campo di testo |
|-------|------------|
| 0 | senza focus, senza cursore |
| 1 | con focus, cursore visibile |
| 2 | con focus, cursore nascosto — alterna 1 e 2 per far lampeggiare il cursore |
| 3 | disattivato |

Il testo più largo del campo scorre in modo che il cursore resti visibile. La modifica è fatta da quattro funzioni, a cui il tuo programma passa il mouse e i codici dei tasti di [Key](./key.md):

| Funzione | Restituisce |
|----------|---------|
| `tk_texthit(x, y, w, h, px, py)` | vero quando il punto è dentro il campo — dagli il focus |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | l'indice del cursore più vicino alla posizione x del mouse *px*, per posizionare il cursore con un clic |
| `tk_textedit$(text$, caret, k)` | il testo dopo l'applicazione del codice di tasto *k* |
| `tk_textcaret(text$, caret, k)` | la posizione del cursore dopo l'applicazione del codice di tasto *k* |

Gestiscono i caratteri stampabili (Maiusc dà le maiuscole), Backspace, Canc, freccia sinistra, freccia destra, Home e Fine. Chiama `tk_textcaret` **prima** di memorizzare il risultato di `tk_textedit$`: entrambe devono vedere il testo com'era prima del tasto.

### Campi di disegno e riquadri di gruppo

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` disegna un'area incassata riempita con *fillcol* in cui il tuo programma può disegnare — una tela, un'anteprima, un tabellone di gioco. (*x*, *y*) e *w* × *h* sono l'**interno**, la parte in cui disegni; il bordo incassato di 2 pixel viene aggiunto all'esterno. Con *nx* e *ny* maggiori di 1 disegna una griglia di campi così, distanti *gapx* e *gapy* pixel, e `tk_drawhit` restituisce l'indice (riga × *nx* + colonna, contando da 0) del campo sotto un punto, o -1. Richiamarla cancella il campo.

`call tk_grouper(x, y, w, h, caption$)` disegna una cornice incisa con una scritta sul bordo superiore, per raggruppare elementi collegati. Con *h* = 0 disegna invece una linea di separazione orizzontale lunga *w*, e con *w* = 0 una verticale. Passa `""` per non avere scritta. Un riquadro di gruppo è solo decorazione e non ha funzione di verifica.

### Esempio {#example}

Un piccolo pannello di controllo: una casella di controllo, un cursore, un gruppo di tre pulsanti di opzione e un pulsante, che governano tutti un cerchio in un campo di disegno.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # il programma tiene ogni valore -- il toolkit si limita a disegnare e verificare
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return

disegna\
![Toolkit per interfacce grafiche](@site/static/img/wiki/toolkit.png)

Tutto ciò che il pannello mostra sta in quattro variabili — `csize`, `filled`, `picked` e le scritte costanti — e l'unico compito del ciclo è cambiarne una quando un clic cade sul suo elemento, poi ridisegnare quell'elemento e l'immagine. `i = picked` passa 1 per il pulsante di opzione selezionato e 0 per gli altri, perché un confronto è esso stesso un numero. I clic si leggono con [ClickB](./clickb.md) e si cancellano con [ClickClear](./clickclear.md), mentre il cursore usa [MouseB](./mouseb.md) per seguire il mouse finché il pulsante resta premuto.

La cartella `Examples/GUI-Demo` contiene un piccolo programma per ogni elemento, tra cui un campo di testo con cursore lampeggiante e una pagina a schede, e `Examples/Demo/tk_gui_demo.kbs` li mette tutti insieme in un'unica finestra a schede. Entrambi sono anche nell'elenco File/Open Example della versione per browser.

### Note

Il toolkit imposta il [Color](./color.md) e il [Font](./font.md) correnti mentre disegna — e anche `tk_checkhit`, `tk_radiohit` e `tk_textcaretat` impostano il carattere, perché misurano il testo. Reimposta il tuo colore e il tuo carattere prima di disegnare qualcosa di tuo dopo una chiamata al toolkit, come fa l'esempio prima dell'etichetta "Size" e del cerchio.

Gli elementi sono disegnati nel grigio chiaro dei programmi classici per computer, `rgb(192,192,192)`; cancella la finestra con quel colore usando [Clg](./clg.md) perché stiano su uno sfondo intonato. Le scritte usano il carattere Tahoma.

`tk_outline(x1, y1, x2, y2)` è una routine di aiuto usata da `tk_grouper` che disegna un rettangolo non riempito spesso un pixel tra due angoli; anche un programma può usarla.

### Vedi anche

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Disponibilità

La libreria di moduli fornita fa parte del [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256). `toolkit.kbs` è stato aggiunto in BASIC-256 2.3.1.
