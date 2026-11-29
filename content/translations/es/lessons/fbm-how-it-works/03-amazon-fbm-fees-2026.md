---
slug: amazon-fbm-fees-2026
title: "Todas las tarifas de Amazon FBM en 2026 y los costes que sustituyen a las tarifas de FBA"
summary: Sabe exactamente qué cobra Amazon a un vendedor FBM y los costes de envío, embalaje y devoluciones que pagas tú en lugar de las tarifas del almacén de Amazon.
outcome: Tienes una lista de cada tarifa de Amazon y de cada coste propio de un pedido FBM.
estCostText: Gratis
---

::: why
FBM tiene menos tarifas de Amazon que FBA, y por eso parece barato. Pero tú asumes los costes que antes cubrían los almacenes de Amazon. Si solo cuentas la parte de Amazon, tu hoja de beneficios te mentirá.
:::

## Qué te cobra Amazon

| Tarifa                             | Cuánto                                                                                                                    | Cuándo                               |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| **Plan Professional**              | $39.99 al mes                                                                                                             | Cada mes                             |
| _o_ plan Individual                | $0.99 por artículo vendido, sin cuota mensual                                                                             | Cada venta                           |
| **Comisión por referencia**        | Un porcentaje del **total** que paga el comprador, artículo **más envío**. 15 % en la mayoría de categorías, mínimo $0.30 | Cada venta                           |
| **Tarifa de gestión de reembolso** | Amazon se queda el 20 % de la comisión por referencia, hasta $5                                                           | Cada reembolso                       |
| Publicidad                         | Lo que decidas gastar                                                                                                     | Opcional, pero normalmente necesaria |

Para un principiante que vende más de unos 40 artículos al mes, el plan Professional sale más barato, y lo necesitas para los anuncios y la mayoría de los informes.

## Hazlo paso a paso

::: step 1. Abre una pestaña de tarifas
En tu hoja de beneficios añade una pestaña llamada "Tarifas FBM". En A1 y B1 escribe: Concepto, Importe. Hacia abajo en la columna A, desde la fila 2, escribe: Precio, Comisión por referencia, Etiqueta de envío, Embalaje, Reserva para devoluciones, Tu tiempo, Total de costes propios y de Amazon.

**Sabrás que funcionó cuando** la pestaña muestre siete etiquetas en la columna A.
:::

::: step 2. Rellena un pedido de ejemplo
Usa tu idea de producto, o el ejemplo de un artículo de $24.99. Escribe el precio en B2. En B3 escribe `=MAX(0.3,0.15*B2)` para la comisión por referencia (usa el porcentaje de tu categoría si no es 15 %). Luego escribe estimaciones en B4 (etiqueta, por ejemplo 6.5), B5 (embalaje, por ejemplo 0.4) y B7 (tu tiempo: minutos por tarifa horaria dividido entre 60, por ejemplo `=5*15/60`). En B6 escribe `=0.04*B2` como reserva para devoluciones.

Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** B3 muestre 3.7485 (o 3.75 redondeado) para un precio de 24.99.
:::

::: step 3. Suma y compara
En B8 escribe `=SUM(B3:B7)`. En B9 escribe `=B2-B8` y pon en A9 la etiqueta "Queda antes de anuncios y stock". Mira el número.

**Sabrás que funcionó cuando** B8 muestre unos 12.90 y B9 unos 12.09 en el ejemplo.
:::

::: step 4. Elige tu plan
En A11 escribe "Artículos al mes que espero". Escribe un número en B11. En B12 escribe `=IF(B11*0.99>39.99,"Professional","Individual")`. El punto de equilibrio son unos 40 artículos, porque 40 por $0.99 son $39.60.

**Sabrás que funcionó cuando** la celda diga "Professional" con 50 e "Individual" con 20.
:::

::: step 5. Prueba el truco del envío
Cambia B2 a 20 y añade una línea de envío de 5 como "lo paga el comprador": la comisión por referencia sobre 25 es la misma que sobre un artículo de $25. Escribe `=MAX(0.3,0.15*25)` en una celda libre y compárala con la comisión de un artículo de $20 con envío gratis.

**Sabrás que funcionó cuando** puedas decir en una frase por qué cobrar el envío no baja la comisión por referencia.
:::

## Si algo sale mal

- **Tu total parece demasiado bajo.** Quizá te dejaste la reserva para devoluciones o tu tiempo. Los dos son costes reales.
- **No encuentras el porcentaje de tu categoría.** Usa 15 % por ahora como estimación segura, y búscalo en la página de tarifas de Seller Central antes de publicar.
- **Una fórmula da error.** Comprueba que los números se escriben sin el signo de dólar en la celda y que las fórmulas empiezan por `=`.

::: callout tip
Como la comisión por referencia incluye el envío, cobrar $5 de envío en un artículo de $20 cuesta la misma comisión que un artículo de $25 con envío gratis. Elige lo que prefieran los compradores: normalmente, envío gratis.
:::

## Lo que Amazon no te cobra

Ni tarifa de preparación de FBA, ni tarifa mensual de almacenamiento, ni tarifa de recepción de inventario, ni recargo por stock antiguo, ni el recargo del 3,5 % por combustible (eso se aplica a las tarifas de preparación de Amazon, no a las tuyas).

## Lo que pagas tú en su lugar

| Coste                           | Qué es                                                                                                |
| ------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **Etiquetas de envío**          | Por pedido, según peso, tamaño y distancia (zona)                                                     |
| **Embalaje**                    | Sobre o caja, cinta, relleno, papel de etiqueta                                                       |
| **Etiquetas de devolución**     | En la mayoría de categorías debes ofrecer etiquetas de devolución prepagadas, y a menudo las pagas tú |
| **Tu tiempo**                   | Preparar, empaquetar, mensajes, devoluciones. Ponle precio, aunque todavía no te pagues a ti mismo    |
| **Almacenamiento**              | Gratis en casa, o una cuota mensual si más adelante usas un 3PL                                       |
| **Paquetes perdidos o dañados** | Algunos los cubren los transportistas o las reclamaciones de Amazon, otros no                         |

Los transportistas también cobran por **peso dimensional** en las cajas más grandes, igual que Amazon con FBA. Una caja grande y ligera puede costar más de enviar de lo que sugiere su peso real.

::: callout mistake
No valores tu propio tiempo en cero. Si FBM solo da beneficio porque trabajas gratis, no sobrevivirá el día en que necesites ayuda.
:::

::: check Con FBM, ¿en qué se basa la comisión por referencia?

- [ ] Solo en el precio del artículo :: Incluye el envío.
- [x] En el total que paga el comprador: artículo más envío :: Correcto. Así que $5 de envío en un artículo de $20 cuesta la misma comisión que $25 con envío gratis.
      :::

::: check ¿Qué coste pagas con FBM en lugar de las tarifas del almacén de Amazon?

- [ ] La tarifa de preparación de FBA :: No se cobra en los pedidos FBM.
- [x] Etiquetas de envío, embalaje y etiquetas de devolución :: Correcto. Cuéntalos o tu hoja de beneficios te mentirá.
      :::

::: checklist Mis tarifas FBM

- Conozco los dos planes y cuál necesito
- Sé que la comisión por referencia incluye el envío
- Conozco la tarifa de gestión de reembolso
- He listado mis costes propios: etiquetas, embalaje, devoluciones, tiempo
- Sé que los transportistas pueden cobrar por peso dimensional
  :::

::: assignment note Mi lista de tarifas
Lista cada tarifa de Amazon y cada coste propio de un pedido de tu idea de producto, con una estimación aproximada de cada coste propio.
:::
