---
title: "Portout"
sidebar_label: "Portout"
---

## PortOut (Istruzione)

### Formato

**portout** *numero_porta_io*, [espressione_intera](./integerexpressions.md)\
**portout** ( *numero_porta_io*, [espressione_intera](./integerexpressions.md) )

### Descrizione

Scrive un valore (0-255) su una porta di I/O di sistema.

Leggere e scrivere le porte di I/O di sistema può essere pericoloso e dare risultati imprevedibili. Questa istruzione può essere disattivata per possibili problemi di sicurezza del sistema. La disponibilità si configura nell'IDE dal menu Modifica\>Preferenze.

Disponibile solo nella versione per Windows. È disattivata per impostazione predefinita dalla versione 2.0.0. Se ti serve questa funzionalità, puoi installare le librerie inpout32.dll da <http://www.highrez.co.uk/Downloads/InpOut32/> e compilare dal sorgente.

### Esempio

    for y = 0 to 255
       portout 0x378,y
       print y + " " + portin(0x379)
       pause .1
    next

invia i numeri da 0 a 255 alla prima porta stampante standard e stampa il valore del registro di stato.

### Vedi anche

[PortIn](./portin.md), [PortOut](./portout.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.41 | Nuovo in questa versione |
