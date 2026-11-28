---
slug: the-profit-sheet
title: "La hoja de beneficios"
summary: "Crea la hoja que te dice lo que realmente te deja cada venta, antes de los anuncios."
outcome: "Tu hoja de beneficios funciona con un producto de ejemplo."
estCostText: "Gratis (Google Sheets o Excel)"
---

::: why
La mayoría de las tiendas de principiantes que fracasan nunca supieron su beneficio real por venta. Contaron el precio del producto y se olvidaron de las comisiones, los reembolsos y los impuestos. Esta hoja hace visibles todos los costes, para que solo pruebes productos que de verdad pueden dar dinero.
:::

## Antes de empezar

- **Una cuenta de Google gratuita** (para Google Sheets) o Excel. Es más fácil con un portátil, pero la aplicación de Google Sheets para el móvil también sirve.
- **15 minutos.**
- Todavía no necesitas un producto. Creas la hoja con un ejemplo y la reutilizas para cada producto que consideres.

## Qué contiene la hoja

Una fila por producto y estas columnas:

| Columna                          | Qué se escribe                                                                       |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| A. Producto                      | Su nombre                                                                            |
| B. Precio de venta               | Lo que paga el cliente, incluido el envío si el envío es "gratis"                    |
| C. Impuesto incluido en el precio | Solo si tus precios incluyen el IVA (UE). Si no, 0                                  |
| D. Ingresos                      | B − C. El dinero que de verdad es tuyo                                               |
| E. Coste del producto            | Lo que te cobra el proveedor por el artículo                                         |
| F. Coste de envío                | Lo que te cobra el proveedor por enviarlo a tu cliente                               |
| G. Aranceles y tasas de importación | Si los pagas tú o tu proveedor para tu país (una fase posterior lo explica)       |
| H. Comisión de pago              | El porcentaje de tu proveedor de pagos × B, más su comisión fija                     |
| I. Aplicaciones por pedido       | Coste mensual de las aplicaciones ÷ los pedidos que esperas al mes                   |
| J. Reserva para reembolsos       | Una parte del precio que esperas perder por reembolsos y problemas                   |
| K. Coste total antes de anuncios | E + F + G + H + I + J                                                                |
| L. Beneficio antes de anuncios   | D − K                                                                                |
| M. Margen antes de anuncios      | L ÷ D, como porcentaje                                                               |

## Un ejemplo resuelto

Los números de abajo son **cifras de ejemplo** para mostrar cómo funciona la hoja. Cámbialos por presupuestos reales de tu producto. Solo la comisión de pago es una tarifa real: la tarifa del plan Basic de Shopify para pagos con tarjeta online, tal como aparecía en la página de precios de Shopify para EE. UU. el 26 de octubre de 2026.

| Concepto                              | Ejemplo (tienda de EE. UU.)                       |
| ------------------------------------- | ------------------------------------------------- |
| Precio de venta (B)                   | $39.99                                            |
| Impuesto incluido en el precio (C)    | $0 (el impuesto sobre ventas de EE. UU. se suma aparte) |
| Ingresos (D)                          | $39.99                                            |
| Coste del producto (E)                | $9.00                                             |
| Coste de envío (F)                    | $6.00                                             |
| Aranceles (G)                         | $0 en este ejemplo                                |
| Comisión de pago (H)                  | 2.9% × 39.99 + $0.30 = $1.46                      |
| Aplicaciones por pedido (I)           | $0.50                                             |
| Reserva para reembolsos (J)           | 5% × 39.99 = $2.00                                |
| **Total antes de anuncios (K)**       | **$18.96**                                        |
| **Beneficio antes de anuncios (L)**   | **$21.03**                                        |
| **Margen (M)**                        | **53%**                                           |

Este producto te deja unos $21 por venta **antes** de pagar para encontrar al cliente. La próxima lección muestra cuánto de eso puedes gastar en anuncios.

## Constrúyela, clic a clic

::: step 1. Crea la hoja

1. Ve a [sheets.google.com](https://sheets.google.com) y haz clic en **Blank spreadsheet** (Hoja de cálculo en blanco), o abre un libro nuevo de Excel.
2. Haz clic en el título de arriba a la izquierda y ponle el nombre **Hoja de beneficios**.
3. En la fila 1, escribe los 13 nombres de columna de la tabla de arriba, de A1 a M1: Producto, Precio de venta, Impuesto incluido en el precio, Ingresos, Coste del producto, Coste de envío, Aranceles, Comisión de pago, Aplicaciones por pedido, Reserva para reembolsos, Coste total antes de anuncios, Beneficio antes de anuncios, Margen antes de anuncios.
4. Selecciona la fila 1 y ponla en **negrita**. Luego usa **View → Freeze → 1 row** (Ver → Inmovilizar → 1 fila), para que los nombres sigan visibles.

**Sabrás que funcionó cuando** la fila 1 tenga 13 nombres y se quede fija al desplazarte.
:::

::: step 2. Escribe los números del ejemplo
En la fila 2, escribe solo las celdas que rellenas a mano:

| Celda | Escribe |
| ----- | ------- |
| A2    | Ejemplo |
| B2    | 39.99   |
| C2    | 0       |
| E2    | 9       |
| F2    | 6       |
| G2    | 0       |
| I2    | 0.5     |

Deja D, H, J, K, L y M vacías. La hoja las calcula.

**Sabrás que funcionó cuando** la fila 2 tenga siete celdas rellenas y seis vacías.
:::

::: step 3. Añade las seis fórmulas
Haz clic en cada celda, escribe la fórmula tal cual y pulsa Intro.

| Celda | Fórmula          | Qué hace                                            |
| ----- | ---------------- | --------------------------------------------------- |
| D2    | `=B2-C2`         | Ingresos: el precio menos el impuesto incluido      |
| H2    | `=B2*0.029+0.30` | Comisión de pago: el 2.9% del precio más $0.30      |
| J2    | `=B2*0.05`       | Reserva para reembolsos: el 5% del precio           |
| K2    | `=SUM(E2:J2)`    | Coste total antes de anuncios                       |
| L2    | `=D2-K2`         | Beneficio antes de anuncios                         |
| M2    | `=L2/D2`         | Margen antes de anuncios                            |

Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula.

Luego haz clic en **M2** y elige **Format → Number → Percent** (Formato → Número → Porcentaje).

El 2.9% y los $0.30 de H2 son la tarifa del ejemplo. Cámbialos por la tarifa de **tu** proveedor de pagos para tu país cuando la sepas.

**Sabrás que funcionó cuando** L2 muestre **21.03** y M2 muestre **53%**. Si es así, tu hoja es correcta. Si no, mira "Si algo sale mal" más abajo.
:::

::: step 4. Hazla reutilizable

1. Haz clic en el número de fila **2** para seleccionar toda la fila y cópiala.
2. Haz clic en la fila **3** y pega. Las fórmulas vienen con ella.
3. En la fila 3, cambia el nombre y los números de B, C, E, F, G e I por un producto que te parezca interesante. Hoy valen las estimaciones.
4. Lee L3 y M3.

A partir de ahora, cada producto nuevo es una fila copiada.

**Sabrás que funcionó cuando** la fila 3 muestre un beneficio distinto y cambie al cambiar el precio de venta.
:::

::: callout warning
En la UE, los precios que se muestran a los consumidores deben incluir los impuestos y los gastos de envío. Así que si vendes por €39.99 y el IVA está incluido, una parte de ese dinero es del Estado. Ponla en la columna C. (El tipo de IVA depende del país; las lecciones "Las reglas de tu país" lo explican.)
:::

::: callout tip
Vender a clientes de otros países suele costar más en comisiones de tarjeta. En la página de precios de Shopify para EE. UU., las tarjetas internacionales suman un 1% a la tarifa. Usa la tarifa de **tu** proveedor y de tu país.
:::

::: callout mistake
No dejes la reserva para reembolsos en cero. Algunos paquetes se pierden, algunos clientes cambian de opinión y algunos productos se rompen. Si no lo planificas, cada problema se come directamente un beneficio que creías tener.
:::

## Si algo sale mal

- **L2 no es 21.03.** Revisa B2 (39.99) y luego cada fórmula con la tabla. El error más habitual es un número escrito en una celda de fórmula.
- **Una celda muestra la fórmula como texto.** Debe empezar con `=`, sin ningún espacio antes.
- **Tu ordenador usa comas para los decimales.** Escribe 39,99 y 0,029, y usa `;` si tu hoja lo pide entre las partes de la fórmula.
- **M2 muestra 0.53 y no 53%.** Dale a la celda formato de porcentaje.

::: check ¿Qué olvidan la mayoría de las tiendas de principiantes que fracasan?

- [ ] El precio del producto :: Suele ser el único coste que sí cuentan.
- [x] Comisiones, reembolsos e impuestos :: Correcto. La hoja hace visibles todos los costes antes de probar.
      :::

::: check ¿Qué es el "beneficio antes de anuncios"?

- [x] Ingresos menos todos los costes excepto los anuncios :: Correcto. Producto, envío, aranceles, comisión de pago, aplicaciones y reembolsos.
- [ ] El precio de venta menos el coste del producto :: Eso deja fuera el envío, las comisiones y los reembolsos.
- [ ] Lo que queda después de los anuncios :: Ese es tu beneficio final, no el beneficio antes de anuncios.
      :::

::: checklist Mi hoja de beneficios

- La hoja tiene las 13 columnas
- Rellené una fila con el ejemplo de arriba y obtuve el mismo resultado
- Añadí una segunda fila con un producto que me gusta, usando mis mejores estimaciones
  :::

::: assignment note Crea y prueba tu hoja
Crea la hoja, copia el ejemplo resuelto y comprueba que obtienes $21.03 de beneficio antes de anuncios. Luego añade una fila con cualquier producto que te parezca interesante y escribe aquí su margen. Por ahora valen las estimaciones.
:::
