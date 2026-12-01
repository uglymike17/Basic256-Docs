---
title: "Operatori di stringa"
sidebar_label: "Operatori di stringa"
---

#### Operatori di stringa

Gli operatori di stringa eseguono un'operazione chiamata concatenazione. Concatenare significa unire due o più stringhe per formarne una più lunga.

| Operatori di stringa |  |  |  |
|----|----|----|----|
| Operatore | Nome | Esempio | Commenti |
| ; | Concatenazione | a ; b | Concatena sempre (converte i numeri in stringhe) |
| \+ | Concatenazione | a + b | Aggiunge b alla fine di a (se a o b, o entrambi, non sono numeri; vedi [IsNumeric](./isnumeric.md)). |
| & | Concatenazione | a & b | Aggiunge b alla fine di a (se a o b, o entrambi, non sono numeri; vedi [IsNumeric](./isnumeric.md)). |
| \* | Ripetizione | a \* i | Ripete la stringa a per i volte (i intero). Se i \<= 0 viene restituita una stringa vuota. |

### Cronologia

|         |                                              |
|---------|----------------------------------------------|
| 2.0.0.0 | Aggiunta la ripetizione di stringhe con l’operatore “\*”. |
