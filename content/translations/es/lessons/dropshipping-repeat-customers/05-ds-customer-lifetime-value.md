---
slug: ds-customer-lifetime-value
title: Valor de vida del cliente
summary: Calcula cuánto vale un cliente con el tiempo, y úsalo para decidir cuánto puedes gastar en conseguir uno.
outcome: Conoces el valor de tu cliente a 90 días y tu tasa de recompra, y los usas en tus decisiones de anuncios.
estCostText: Gratis
---

::: why
Si los clientes solo compran una vez, tienes que ganar dinero con el primer pedido. Si muchos vuelven, puedes permitirte gastar un poco más para conseguirlos. El valor de vida del cliente (LTV) te dice en cuál de las dos situaciones estás, con tus propios datos y no con suposiciones.
:::

## Antes de empezar

- **Al menos 3 meses de pedidos.** Si todavía no los tienes, lee la lección, prueba el ejemplo y vuelve más tarde.
- **El panel de Shopify**, donde puedes exportar pedidos y clientes.
- **Google Sheets o Excel.**
- **Tu coste por producto**, para poder estimar el beneficio bruto.

## Dos números que importan

- **Tasa de recompra:** la parte de clientes que compraron más de una vez en un periodo (por ejemplo, 90 días).
- **Valor del cliente a 90 días:** el beneficio bruto total de un grupo de clientes en los 90 días posteriores a su primer pedido, dividido entre el número de clientes.

Usa el beneficio bruto (después del coste del producto y del envío), no los ingresos.

## Un ejemplo resuelto (números inventados)

100 clientes compraron por primera vez en julio. En los siguientes 90 días, 12 de ellos volvieron a comprar. Entre todos hicieron 100 primeros pedidos y 14 pedidos repetidos. El beneficio bruto medio por pedido es $15.

- Beneficio bruto: 114 pedidos × $15 = $1,710
- Valor a 90 días: $1,710 ÷ 100 = $17.10 por cliente
- Tasa de recompra: 12 ÷ 100 = 12 %

El beneficio del primer pedido es $15, así que los $2.10 de más son lo que aportan los compradores que repiten.

## Hazlo paso a paso

::: step 1. Exporta los pedidos
En Shopify abre **Orders** (Pedidos), filtra por fecha hasta el mes que quieras (de hace al menos 90 días) y usa **Export** (Exportar) para descargar un CSV. Ábrelo en tu hoja. Conserva las columnas: correo del cliente, fecha del pedido, total, envío.

**Sabrás que funcionó cuando** tu hoja tenga una fila por pedido con el correo del cliente.
:::

::: step 2. Cuenta los clientes y los que repiten
Haz una columna con los correos únicos. Una forma sencilla: copia la columna de correos a una pestaña nueva y usa **Data** (Datos), **Remove duplicates** (Quitar duplicados). El número de filas que quedan son tus clientes. Luego cuenta cuántos correos aparecen más de una vez, con `=COUNTIF(A:A,A2)` junto a cada correo, y cuenta las filas con un resultado de 2 o más. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** tengas el número de clientes y el de compradores que repiten.
:::

::: step 3. Suma el beneficio bruto
Estima el beneficio bruto por pedido como el total menos el coste del producto menos el envío. Si no tienes los costes por pedido, usa tu margen medio de la hoja de beneficios multiplicado por el total del pedido. Súmalo para los 90 días posteriores al primer pedido de cada cliente.

**Sabrás que funcionó cuando** tengas un total de beneficio bruto para el grupo.
:::

::: step 4. Calcula los dos números
En tu hoja escribe: tasa de recompra `=repeaters/customers`, y valor a 90 días `=gross_profit/customers` (usa los nombres de tus celdas). Compara el valor a 90 días con el beneficio del primer pedido.

**Sabrás que funcionó cuando** tus números tengan la forma del ejemplo: un porcentaje y una cantidad en dólares.
:::

::: step 5. Escribe tu regla
Escribe: "Mi coste máximo por primer pedido es $X." Parte del beneficio del primer pedido. Si quieres contar algo del valor de la recompra, suma como mucho la mitad del beneficio extra de las recompras, y solo si tu plan de dinero lo permite.

**Sabrás que funcionó cuando** tengas un número escrito donde lo vean tus revisiones de anuncios.
:::

## Si algo sale mal

- **No hay datos suficientes.** Usa un periodo más largo o espera. No adivines una tasa de recompra.
- **Los productos de regalo tienen una tasa de recompra muy baja.** Es normal. Céntrate en el beneficio del primer pedido y en el AOV.
- **Los correos son distintos para la misma persona.** Únelos por nombre y dirección si puedes; si no, acepta el error.

::: callout warning
Gastar en función del valor futuro requiere dinero hoy. Nunca subas el gasto en anuncios solo por el LTV si tu plan de dinero a 13 semanas no lo respalda.
:::

::: checklist LTV

- Exporté los pedidos de un grupo a 90 días
- Calculé la tasa de recompra
- Calculé el valor a 90 días
- Escribí mi coste máximo por primer pedido
  :::

::: assignment note Mi valor de cliente
Escribe tu tasa de recompra, el valor a 90 días y el coste máximo por primer pedido.
:::
