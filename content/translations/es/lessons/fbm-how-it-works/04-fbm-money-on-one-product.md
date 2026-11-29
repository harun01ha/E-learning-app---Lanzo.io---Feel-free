---
slug: fbm-money-on-one-product
title: "El dinero de un producto: tu hoja de beneficios FBM"
summary: Añade una pestaña FBM a tu hoja de beneficios, trabaja un producto de ejemplo y compáralo con FBA para ver cuándo compensa de verdad enviarlo tú.
outcome: Tu hoja de beneficios muestra el beneficio, el margen y el retorno de un producto FBM de ejemplo, junto al resultado FBA del mismo producto.
estCostText: Gratis (Google Sheets o Excel)
---

::: why
FBM es adecuado para unos productos y erróneo para otros, y la única forma de saberlo son los números. Esta hoja es la herramienta que usarás para aceptar o rechazar cada idea de producto en la fase "Encuentra un producto apto para FBM".
:::

## Dos palabras que necesitas

- **Coste de llegada (landed cost):** lo que cuesta una unidad cuando llega a tu casa o a tu almacén: precio de fábrica más transporte, aranceles e inspección, dividido entre el número de unidades.
- **Retorno de la inversión (ROI):** beneficio ÷ coste de llegada. Cuánto trabaja cada dólar de stock.

## Añade una pestaña FBM

Abre la hoja de beneficios de la fase "El dinero en números claros" y añade una pestaña llamada "FBM":

| Columna                    | Qué se escribe                                                              |
| -------------------------- | --------------------------------------------------------------------------- |
| A. Producto                | Nombre y tamaño                                                             |
| B. Precio                  | Lo que paga el comprador, envío incluido                                    |
| C. Coste de llegada        | Fábrica + transporte + aranceles + inspección, por unidad                   |
| D. Comisión por referencia | % de la categoría × B (mínimo $0.30)                                        |
| E. Etiqueta de envío       | De Buy Shipping o de un presupuesto del transportista, para una zona típica |
| F. Embalaje                | Sobre o caja, cinta, relleno, etiqueta                                      |
| G. Tu tiempo               | Minutos por pedido × tu tarifa por hora ÷ 60                                |
| H. Anuncios por unidad     | Tu presupuesto de anuncios ÷ unidades que esperas vender                    |
| I. Reserva para problemas  | Un porcentaje de B para devoluciones, etiquetas de devolución y daños       |
| J. Costes totales          | C + D + E + F + G + H + I                                                   |
| K. Beneficio               | B − J                                                                       |
| L. Margen                  | K ÷ B                                                                       |
| M. ROI                     | K ÷ C                                                                       |

## Ejemplo 1: un producto pequeño y ligero

**Todos los números del producto son un ejemplo**, inventados para mostrar el método. El producto: bolsas reutilizables de silicona para alimentos, $24.99 con envío gratis, 12 oz en una caja de 10 × 8 × 2 pulgadas.

| Concepto                                     | Ejemplo    |
| -------------------------------------------- | ---------- |
| Precio (B)                                   | $24.99     |
| Coste de llegada (C)                         | $4.20      |
| Comisión por referencia (D): 15 % × 24.99    | $3.75      |
| Etiqueta de envío (E)                        | $6.50      |
| Embalaje (F)                                 | $0.40      |
| Tu tiempo (G): 5 minutos a $15 la hora       | $1.25      |
| Anuncios por unidad (H): más altos sin Prime | $4.50      |
| Reserva para problemas (I): 4 % × 24.99      | $1.00      |
| **Costes totales (J)**                       | **$21.60** |
| **Beneficio (K)**                            | **$3.39**  |
| **Margen (L)**                               | **14 %**   |
| **ROI (M)**                                  | **81 %**   |

El mismo producto con FBA (del ejemplo de la ruta de FBA) dio **$7.58, un margen del 30 %**. Para un producto pequeño y ligero que se vende a menudo, FBA suele ganar: Amazon envía más barato que tú, y la insignia Prime baja el coste de los anuncios.

## Ejemplo 2: un producto pesado

FBM empieza a ganar cuando los productos son pesados o voluminosos, porque las tarifas de preparación de Amazon suben rápido con el peso. En un ejemplo de 2026 de SellerSprite, un producto de 35 lb que se vendía a $89.99 tenía tarifas de FBA de más de $50 por unidad, frente a unos $34 para enviarlo tú. Esa diferencia es el beneficio.

Haz el tuyo: pon tu producto en las pestañas de FBA y de FBM. Usa la **Revenue Calculator** (Calculadora de ingresos) de Amazon para la tarifa de FBA y un precio de etiqueta real para FBM.

## Nuestras pautas para un primer producto

Las mismas que en la ruta de FBA: **margen de al menos el 20 %** después de anuncios, **ROI de al menos el 100 %** y un precio de entre unos **$15 y $50**. Son pautas de esta ruta, no reglas de Amazon. El ejemplo 1 no las cumple con FBM, y para eso sirve la hoja.

## Hazlo paso a paso

::: step 1. Crea los encabezados
En tu hoja de beneficios añade una pestaña llamada "FBM". En la fila 1, celdas A1 a M1, escribe los 13 nombres de columna de la tabla (Producto, Precio, Coste de llegada, Comisión por referencia, Etiqueta de envío, Embalaje, Tu tiempo, Anuncios por unidad, Reserva para problemas, Costes totales, Beneficio, Margen, ROI).

**Sabrás que funcionó cuando** los 13 nombres estén en A1 a M1, uno por celda.
:::

::: step 2. Escribe el ejemplo 1 en la fila 2
Escribe los datos: A2 `Bolsas de silicona`, B2 `24.99`, C2 `4.20`, E2 `6.50`, F2 `0.40`, H2 `4.50`. Luego escribe las fórmulas:

- D2: `=MAX(0.3,0.15*B2)`
- G2: `=5*15/60`
- I2: `=0.04*B2`
- J2: `=C2+D2+E2+F2+G2+H2+I2`
- K2: `=B2-J2`
- L2: `=K2/B2` (dale formato de porcentaje)
- M2: `=K2/C2` (dale formato de porcentaje)

Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula.

**Sabrás que funcionó cuando** J2 muestre unos 21.60, K2 unos 3.39, L2 14 % y M2 81 %.
:::

::: step 3. Añade la comparación con FBA
Añade una fila 3 con el mismo producto en FBA: escribe el beneficio del ejemplo de la ruta de FBA ($7.58) en K3 y 30 % en L3, y pon en A3 la etiqueta "Mismo producto, FBA". Mira los dos márgenes uno junto al otro.

**Sabrás que funcionó cuando** puedas decir cuál es mejor para este producto y por cuántos puntos porcentuales.
:::

::: step 4. Prueba tu propio producto pesado
En la fila 5 pon una idea de producto más pesado (unas 10 lb). Saca la tarifa de FBA de la Calculadora de ingresos de Amazon (la lección de la victoria rápida te enseña dónde) y un presupuesto de etiqueta real para FBM (sirve la calculadora de tarifas online de un transportista). Rellena las mismas columnas en la fila FBM y escribe el beneficio de FBA en una segunda fila.

**Sabrás que funcionó cuando** las dos filas tengan un beneficio y sepas cuál es más alto.
:::

::: step 5. Comprueba las pautas
En N1 escribe "¿Cumple?" y en N2 escribe `=IF(AND(L2>=0.2,M2>=1,B2>=15,B2<=50),"Sí","No")`. Cópialo hacia abajo en tus otras filas.

**Sabrás que funcionó cuando** el ejemplo 1 muestre "No" y puedas decir cuál de los tres límites incumple (margen y ROI).
:::

## Si algo sale mal

- **Tu margen sale como 0.136 y no como 14 %.** Selecciona la celda y usa el botón de formato de porcentaje.
- **El ROI es enorme o da error.** Comprueba que el coste de llegada está en C y no es cero.
- **Tu producto pesado pierde dinero en las dos pestañas.** Eso es útil: recházalo y prueba con otro.

::: callout tip
Pesa y mide el paquete **ya empaquetado**, sobre y todo. Un sobre más pequeño que evite el peso dimensional puede ahorrar más que cualquier descuento que negocies.
:::

::: callout mistake
No uses el precio de etiqueta más barato que encuentres para la zona más cercana. Usa una zona típica y más lejana, porque los compradores están repartidos por todo el país.
:::

::: check ¿Por qué la hoja de FBM tiene una columna "tu tiempo"?

- [ ] Es solo decoración opcional :: Tu tiempo es un coste real.
- [x] Empaquetar cada pedido te lleva tiempo, y el tiempo tiene un valor :: Correcto. Minutos por pedido × tu tarifa por hora.
      :::

::: check ¿Por qué los anuncios por unidad suelen ser más altos con FBM?

- [x] Sin la insignia Prime, puede hacer falta más publicidad para conseguir la venta :: Correcto. Por eso el ejemplo usa un coste de anuncios más alto.
- [ ] Amazon cobra más por clic a los vendedores FBM :: El precio del clic no es distinto para FBM.
      :::

::: checklist Mi hoja de beneficios FBM

- Mi pestaña FBM tiene las 13 columnas
- Copié el ejemplo 1 y me salió un beneficio de $3.39 y un margen del 14 %
- Lo comparé con el resultado de FBA del mismo producto
- Sé por qué los productos pesados suelen encajar mejor con FBM
- Le puse valor a mi propio tiempo
  :::

::: assignment note Mi ejemplo en números
Elige una idea de producto más pesado (por ejemplo, de unas 10 lb). Ponla en las dos pestañas: la tarifa de FBA de la Calculadora de ingresos de Amazon y un precio de etiqueta real para FBM. Escribe los dos beneficios. ¿Cuál gana y por cuánto?
:::
