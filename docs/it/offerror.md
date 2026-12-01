---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (Istruzione)

### Formato

**offerror**

### Descrizione

Rimuove l'ultima routine di gestione degli errori definita con l'istruzione [OnError](./onerror.md). Le routine di gestione sono tenute in una pila: se è ancora definita una routine precedente, quella torna attiva. Se sono state rimosse tutte, la gestione degli errori torna al comportamento predefinito e un errore ferma il programma.

### Esempio

Vedi gli esempi d'uso nelle pagine [OnError](./onerror.md) e [ThrowError](./throwerror.md).

### Vedi anche

[Error Codes](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.6z | Nuovo in questa versione |
