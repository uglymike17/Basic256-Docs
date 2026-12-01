---
title: "Redim"
sidebar_label: "Redim"
---

## Redim (Istruzione)

### Formato

**redim** [variabile_array](./arrays.md) ( *intero* )\
**redim** [variabile_array](./arrays.md) ( *intero* ) **fill** [espressione](./expressions.md)\
**redim** [variabile_array](./arrays.md) \[ *intero* \]\
**redim** [variabile_array](./arrays.md) \[ *intero* \] **fill** [espressione](./expressions.md)\
**redim** [variabile_array](./arrays.md) ( [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md))\
**redim** [variabile_array](./arrays.md) ( [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)) **fill** [espressione](./expressions.md)\
**redim** [variabile_array](./arrays.md) \[ [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)\]\
**redim** [variabile_array](./arrays.md) \[ [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)\] **fill** [espressione](./expressions.md)\

### Descrizione

Ridimensiona un array creato in precedenza, conservando i dati. Se l'array viene ingrandito, i nuovi elementi ricevono un valore iniziale, così possono essere letti subito: la stringa vuota per una variabile il cui nome termina con **$**, e il numero intero 0 per qualunque altra variabile. Aggiungi la clausola fill per dar loro invece un valore iniziale a tua scelta. In ogni caso il riempimento riguarda solo i nuovi elementi, quindi i valori già presenti nell'array restano sempre. Se l'array viene ridotto, gli elementi tagliati dalla fine vanno persi.

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Cronologia

|            |                                    |
|------------|------------------------------------|
| 0.9.5t | Nuovo in questa versione |
| 1.99.99.57 | Aggiunto il riempimento degli elementi non assegnati |
| 2.1 | I nuovi elementi vengono riempiti con 0 (o "" per un nome con $) invece di restare non assegnati |
