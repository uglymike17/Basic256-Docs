---
title: "Operadores de strings"
sidebar_label: "Operadores de strings"
---

#### Operadores de strings

Os operadores de strings fazem uma operação chamada concatenação. Concatenar é juntar duas ou mais strings para formar uma string mais comprida.

| Operadores de strings |  |  |  |
|----|----|----|----|
| Operador | Nome | Exemplo | Comentários |
| ; | Concatenação | a ; b | Concatena sempre (converte os números em strings) |
| \+ | Concatenação | a + b | Acrescenta b ao fim de a (se a ou b, ou ambos, não forem números; veja [IsNumeric](./isnumeric.md)). |
| & | Concatenação | a & b | Acrescenta b ao fim de a (se a ou b, ou ambos, não forem números; veja [IsNumeric](./isnumeric.md)). |
| \* | Repetição | a \* i | Repete a string a, i vezes (i inteiro). Se i \<= 0, é devolvida uma string vazia. |

### Histórico

|         |                                              |
|---------|----------------------------------------------|
| 2.0.0.0 | Acrescentada a repetição de strings com o operador “\*”. |
