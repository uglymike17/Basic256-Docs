---
title: "Operadores bit a bit"
sidebar_label: "Operadores bit a bit"
---

#### Operadores bit a bit

Los operadores bit a bit solo funcionan con valores enteros largos (desde 1.99.99.19), en el intervalo de −9.223.372.036.854.775.808 a 9.223.372.036.854.775.807. Usar un número fuera de este intervalo produce avisos, errores o resultados inesperados.

| Operadores bit a bit |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| ~ | Negación bit a bit | ~a |  |
| & | Conjunción bit a bit | a & b | Devuelve los bits que están activos a la vez en el entero a y en el entero b. Si uno o los dos valores son cadenas, el operador & las concatena en una sola cadena. |
| \| | Disyunción bit a bit | a \| b | Devuelve los bits del entero a o del entero b. |
| \<\< | Desplazamiento a la izquierda | a \<\< b | Devuelve los bits del entero a desplazados b posiciones a la izquierda. Cada posición duplica el valor. |
| \>\> | Desplazamiento a la derecha | a \>\> b | Devuelve los bits del entero a desplazados b posiciones a la derecha. Cada posición divide el valor por la mitad, y se descartan los bits que salen por el extremo. |

Los dos operadores de desplazamiento tienen más prioridad que `&` y `|`, pero menos que `+` y `-`, así que `a + b << c` significa `(a + b) << c`. Consulta [Orden de las operaciones](./orderofoperators.md).

Un número de posiciones negativo desplaza en el sentido contrario, así que `a << -2` da el mismo resultado que `a >> 2`. Desplazar 64 posiciones o más devuelve 0.

El desplazamiento trabaja sobre el patrón de bits del valor y no extiende el signo. Un desplazamiento a la derecha nunca arrastra el bit de signo, así que `-8 >> 1` devuelve un número positivo grande en lugar de -4; usa `\` ([división entera](./arithmeticoperators.md)) si quieres dividir por la mitad conservando el signo. Un desplazamiento a la izquierda puede llevar un bit a la posición del signo y dar un resultado negativo.
