---
title: "Portin"
sidebar_label: "Portin"
---

## PortIn (Funzione)

### Formato

**portin** ( *numero_porta_io* )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Legge una porta di I/O di sistema e ne restituisce il valore (0-255).

Leggere e scrivere le porte di I/O di sistema può essere pericoloso e dare risultati imprevedibili. Questa istruzione può essere disattivata per possibili problemi di sicurezza del sistema. La disponibilità si configura nell'IDE dal menu Modifica\>Preferenze.

Disponibile solo nella versione per Windows. È disattivata per impostazione predefinita dalla versione 2.0.0. Se ti serve questa funzionalità, puoi installare le librerie inpout32.dll da <http://www.highrez.co.uk/Downloads/InpOut32/> e compilare dal sorgente.

### Esempio

Vedi l'esempio nella pagina [PortOut](./portout.md).

### Vedi anche

[PortIn](./portin.md), [PortOut](./portout.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.41 | Nuovo in questa versione |
