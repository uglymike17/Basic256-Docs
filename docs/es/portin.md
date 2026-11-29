---
title: "Portin"
sidebar_label: "Portin"
---

## PortIn (Función)

### Formato

**portin** ( *número de puerto de E/S* )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Lee un puerto de E/S del sistema y devuelve su valor (0-255).

Leer y escribir puertos de E/S del sistema puede ser peligroso y dar resultados imprevisibles. Esta instrucción puede estar desactivada por posibles problemas de seguridad del sistema. Su disponibilidad se configura en el IDE en el menú Editar\>Preferencias.

Solo está disponible en la versión para Windows. Desde la versión 2.0.0 está desactivada por defecto. Si necesitas esta función, puedes instalar las bibliotecas inpout32.dll de <http://www.highrez.co.uk/Downloads/InpOut32/> y compilar desde el código fuente.

### Ejemplo

Consulta el ejemplo de la página de [PortOut](./portout.md).

### Véase también

[PortIn](./portin.md), [PortOut](./portout.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.41 | Nuevo en esta versión  |
