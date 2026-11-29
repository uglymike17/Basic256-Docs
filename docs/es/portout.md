---
title: "Portout"
sidebar_label: "Portout"
---

## PortOut (Instrucción)

### Formato

**portout** *número de puerto de E/S*, [expresión_entera](./integerexpressions.md)
**portout** ( *número de puerto de E/S*, [expresión_entera](./integerexpressions.md) )

### Descripción

Escribe un valor (0-255) en un puerto de E/S del sistema.

Leer y escribir puertos de E/S del sistema puede ser peligroso y dar resultados imprevisibles. Esta instrucción puede estar desactivada por posibles problemas de seguridad del sistema. Su disponibilidad se configura en el IDE en el menú Editar\>Preferencias.

Solo está disponible en la versión para Windows. Desde la versión 2.0.0 está desactivada por defecto. Si necesitas esta función, puedes instalar las bibliotecas inpout32.dll de <http://www.highrez.co.uk/Downloads/InpOut32/> y compilar desde el código fuente.

### Ejemplo

    for y = 0 to 255
       portout 0x378,y
       print y + " " + portin(0x379)
       pause .1
    next

enviará los números 0-255 al primer puerto de impresora estándar y mostrará el valor del registro de estado.

### Véase también

[PortIn](./portin.md), [PortOut](./portout.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.41 | Nuevo en esta versión  |
