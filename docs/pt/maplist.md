---
title: "Maplist"
sidebar_label: "Maplist"
---

## Lista de map - chaves e valores

Uma lista de map é uma associação de chaves string a valores. A chave e o valor são separados por **‘-\>’**, e os pares chave-valor são separados por vírgulas **‘,’**. Lembre-se de que os maps são ordenados automaticamente pelas chaves, e que uma lista de map é ordenada automaticamente durante a execução.

Pode usar listas de map em muitas instruções que esperam maps, e também para criar um map sem a instrução [map](./map.md).

Uma lista de map pode ocupar as linhas que forem precisas, um par por linha, com um [comentário](./rem.md) dentro das chavetas. Veja [Listas](./lists.md).

### Exemplo

    inventory = {"apple"->.27,"bananna"->.18,"orange"->.43, "grapefruit"->1.02}
    print "fruit","price"
    foreach f -> p in inventory
        ? f,p
    next

### Histórico

|         |                 |
|---------|-----------------|
| 2.0.0.0 | Acrescentadas as listas de map |
| 2.1.2 | As listas de map podem ser escritas em várias linhas, com comentários dentro das chavetas |
