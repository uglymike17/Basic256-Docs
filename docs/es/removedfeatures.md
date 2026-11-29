---
title: "Funciones eliminadas"
sidebar_label: "Funciones eliminadas"
---

## Funciones e instrucciones eliminadas

A veces, durante la evolución de un programa (y de muchos sistemas), se ve que algunas funciones que se añadieron en su momento ya no hacen falta o tienen que cambiar radicalmente para poder seguir avanzando. Esta página recoge los cambios de ese tipo.

| Instrucciones y funciones eliminadas |  |  |
|----|----|----|
| Versión | Instrucción(es) | Explicación |
| 0.9.9.26 | **color** *rojo*, *azul*, *verde* -y- **color** ( *rojo*, *azul*, *verde* ) | Esta forma de la instrucción color quedó obsoleta y debe sustituirse por “**color** **rgb** ( *rojo*, *azul*, *verde* ) |
| 0.9.9.45 | **decimal** *n* | La instrucción decimal servía para indicar el número máximo de decimales que se mostraban en un número de coma flotante. Al reescribir la presentación para mostrar números muy grandes y muy pequeños en notación científica, esta función se eliminó. |
