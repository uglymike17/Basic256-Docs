---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (Funzione)

### Formato

**instrx** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) )\
**instrx** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) , [espressione_inizio](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Controlla se il testo descritto dall'[espressione_regolare](./regularexpressions.md) è contenuto nella stringa [espressione_stringa_pagliaio](./stringexpressions.md). Se lo è, la funzione restituisce la posizione del primo carattere del primo punto in cui c'è corrispondenza. Altrimenti restituisce 0.

Puoi indicare facoltativamente con [espressione_inizio](./integerexpressions.md) la posizione da cui parte la ricerca. Se l'inizio è 1 o più, la ricerca parte da quel carattere contando dall'inizio. Se l'inizio è \< 0, la ricerca parte dall'n-esimo carattere contando dalla fine. La ricerca va SEMPRE in avanti.

### Nota

Le posizioni nelle stringhe partono da 1.

### Esempio

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

visualizzerà

    4
    12

### Note

**instrx** si può usare per verificare se una stringa corrisponde a un'espressione regolare. Nell'esempio seguente la funzione isnumber restituisce vero se la stringa passata ha il formato di un numero decimale, e falso se no.

    function isnumber(s$)
       # restituisce vero se è un numero - falso se no
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

Per impostazione predefinita le espressioni regolari sono “avide” (greedy). Questo comportamento può essere cambiato con l'istruzione [RegexMinimal](./regexminimal.md).

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                           |
|------------|---------------------------|
| 0.9.6.56 | Nuovo in questa versione |
| 1.99.99.53 | Aggiunta la posizione iniziale \< 0 |
