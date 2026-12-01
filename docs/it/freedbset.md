---
title: "Freedbset"
sidebar_label: "Freedbset"
---

## FreeDBSet (Funzione)

### Formato

**freedbset** ( [numero_database](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

BASIC256 permette di avere più database, con più insiemi di risultati, aperti contemporaneamente. La funzione **freedbset** restituisce un [numero_recordset](./integerexpressions.md) libero per una connessione a database aperta, che puoi usare nella prossima istruzione [DBOpenSet](./dbopenset.md). Quando un recordset viene chiuso, **freedbset** rimette quel numero nell'elenco dei numeri di recordset disponibili e può riassegnarlo.

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Cronologia

|          |     |
|----------|-----|
| 0.9.9.17 | Nuovo |
