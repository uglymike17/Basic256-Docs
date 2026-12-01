---
title: "Variáveis"
sidebar_label: "Variáveis"
---

## Variáveis

Pode pensar numa variável como um lugar na memória do computador onde se guardam coisas. Cada variável tem um nome, que tem de começar por uma letra e pode ter qualquer número de letras, algarismos e cifrões. Os nomes distinguem maiúsculas de minúsculas: a variável ’a’ não é a mesma que a variável “A”.\
No BASIC-256, não precisa de definir uma variável antes de a usar. A variável é criada quando recebe um valor pela primeira vez, e mantém o seu valor até o programa terminar ([end](./end.md)) ou até a variável ser apagada com [unassign](./unassign.md).

A palavra-chave **let** pode, opcionalmente, ser posta à frente de uma atribuição, por isso `let a = 99` faz exatamente o mesmo que `a = 99`. É aceite por compatibilidade com dialetos de BASIC mais antigos e pode ser usada ao atribuir a uma variável simples, a um [array](./arrays.md) inteiro ou a um único elemento de um array.

### Exemplo

|  |  |
|----|----|
| a = 99 | Atribui o inteiro 99 à variável a |
| nom = “Jim” | Atribui a string “Jim” à variável nom |
| print “Say hello to ” + nom | Junta a string de nom à string “Say hello to ” e mostra o resultado |
| a = a + 1 | Pega no valor de a e soma-lhe um, e depois guarda o novo valor de volta em a |
| let a = 99 | A palavra-chave opcional let; idêntico a a = 99 |

### Ver também

- [Operadores de variáveis](./variableoperators.md)

### Histórico

|           |                             |
|-----------|-----------------------------|
| 1.99.99.8 | A tipagem das variáveis foi removida |
