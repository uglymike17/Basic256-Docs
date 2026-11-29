---
title: "Freedbset"
sidebar_label: "Freedbset"
---

## FreeDBSet (Función)

### Formato

**freedbset** ( [número_de_base_de_datos](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

BASIC256 permite tener abiertas a la vez varias bases de datos con varios conjuntos de resultados. La función **freedbset** devuelve un [número_de_conjunto_de_registros](./integerexpressions.md) libre para una conexión de base de datos abierta, que puedes usar en la siguiente instrucción [DBOpenSet](./dbopenset.md). Cuando se cierra un conjunto, **freedbset** devuelve ese número a la lista de números de conjunto disponibles y puede volver a darlo.

### Véase también

*(Consulta el [índice](./start.md).)*

### Historial

|          |         |
|----------|---------|
| 0.9.9.17 | Nuevo   |
