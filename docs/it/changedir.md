---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (Istruzione)

### Formato

**changedir** [espressione_stringa](./stringexpressions.md)\
**changedir** ( [espressione_stringa](./stringexpressions.md) )

### Descrizione

Cambia la directory di lavoro corrente nel percorso indicato dall'[espressione](./expressions.md). Su tutti i sistemi (Windows compreso) le cartelle di un percorso completo sono separate da una barra (/).

### Permessi

Changedir non viene controllata e **non** amplia ciò che un programma può usare. La cartella in cui un programma può leggere e scrivere viene fissata all'avvio del programma e non segue la directory di lavoro. Dopo un `changedir` fuori dalla cartella del programma, un semplice nome di file verrà cercato nella nuova directory di lavoro, e usarlo chiederà il permesso dell'utente come per qualunque altro file fuori dalla cartella del programma. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6r | Nuovo in questa versione |
