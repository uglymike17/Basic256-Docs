---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (Funzione)

### Formato

**netread**\
**netread** ( )\
**netread** ( [numero_socket_di_rete](./integerexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Legge dati dalla connessione di rete indicata e li restituisce come stringa. Questa funzione aspetta finché non riceve dei dati. Se il [numero_socket_di_rete](./integerexpressions.md) non è indicato, viene usato il socket numero zero (0).

### Esempio

Vedi l'esempio d'uso nella pagina [NetConnect](./netconnect.md).

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.31 | Nuovo in questa versione |
