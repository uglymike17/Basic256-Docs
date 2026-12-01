---
title: "Netlisten"
sidebar_label: "Netlisten"
---

## NetListen (Istruzione)

### Formato

**netlisten** *numero_porta*\
**netlisten** ( *numero_porta*)\
**netlisten** [numero_socket_di_rete](./integerexpressions.md), *numero_porta*\
**netlisten** ( [numero_socket_di_rete](./integerexpressions.md), *numero_porta*)

### Descrizione

Apre una connessione di rete (server) su una porta precisa e aspetta che un altro programma si colleghi. Se il [numero_socket_di_rete](./integerexpressions.md) non è indicato, viene usato il socket numero zero (0).

### Esempio

Vedi l'esempio d'uso nella pagina [NetConnect](./netconnect.md).

### Permessi

Netlisten accetta connessioni solo da programmi in esecuzione sullo stesso computer. È ciò che serve a una coppia di programmi scritti e provati insieme, e impedisce a un programma di aprire un accesso al computer dall'esterno.

Per accettare connessioni da altri computer — due computer di un'aula che parlano tra loro, per esempio — spunta *NETLISTEN accetta connessioni da altri computer* nella scheda Avanzate delle Preferenze.

### Vedi anche

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.31 | Nuovo in questa versione |
