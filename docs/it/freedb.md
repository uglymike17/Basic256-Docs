---
title: "Freedb"
sidebar_label: "Freedb"
---

## FreeDB (Funzione)

### Formato

**freedb**\
**freedb** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

BASIC256 permette di avere più database aperti contemporaneamente. La funzione **freedb** restituisce un [numero_database](./integerexpressions.md) libero che puoi usare nella prossima istruzione [DBOpen](./dbopen.md). Quando un database viene chiuso, **freedb** rimette quel numero nell'elenco dei numeri di database disponibili e può riassegnarlo.

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.17 | Nuovo in questa versione |
