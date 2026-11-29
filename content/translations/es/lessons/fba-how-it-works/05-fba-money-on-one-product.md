---
slug: fba-money-on-one-product
title: "El dinero de un producto: coste puesto en destino, tarifas de Amazon, publicidad y tu beneficio"
summary: "Añade una pestaña de FBA a tu hoja de beneficios y recorre línea por línea un producto de ejemplo."
outcome: "Tu hoja de beneficios muestra el beneficio, el margen y el retorno de un producto de FBA de ejemplo después de todas las tarifas."
estCostText: "Gratis (Google Sheets o Excel)"
---

::: why
Un producto que se vende por $25 y cuesta $4 fabricar parece un gran negocio. Después de las tarifas de Amazon, el envío y la publicidad puede dejar $5, o menos. Esta hoja es la herramienta que usarás para aceptar o descartar cada idea de producto en la fase "Encontrar un producto", así que vale la pena hacerla bien una vez.
:::

## Dos términos que necesitas

- **Coste puesto en destino (landed cost):** lo que te cuesta una unidad cuando llega a Amazon. Es el precio de fábrica más el transporte, los aranceles de importación y cualquier inspección, dividido entre el número de unidades.
- **Retorno de la inversión (ROI):** beneficio ÷ coste puesto en destino. Te dice cuánto trabaja cada dólar de stock.

## Añade una pestaña de FBA a tu hoja de beneficios

Abre la hoja de beneficios de la fase "El dinero en números sencillos" y añade una pestaña llamada "FBA". Una fila por producto, con estas columnas:

| Columna                          | Qué se escribe                                                                   |
| -------------------------------- | -------------------------------------------------------------------------------- |
| A. Producto                      | Nombre y tamaño                                                                  |
| B. Precio                        | Lo que paga el comprador                                                         |
| C. Coste puesto en destino       | Precio de fábrica + transporte + aranceles + inspección, por unidad              |
| D. Tarifa de referencia          | % de la categoría × B (mínimo $0.30)                                             |
| E. Tarifa de preparación y envío | De la Revenue Calculator                                                         |
| F. Colocación de entrada         | Por unidad, según tu elección de envío                                           |
| G. Almacenamiento                | Pies cúbicos por unidad × tarifa mensual × meses que esperas que esté almacenado |
| H. Publicidad por unidad         | Tu presupuesto de publicidad ÷ unidades que esperas vender                       |
| I. Margen para imprevistos       | Una pequeña parte de B para devoluciones y unidades dañadas                      |
| J. Costes totales                | C + D + E + F + G + H + I                                                        |
| K. Beneficio                     | B − J                                                                            |
| L. Margen                        | K ÷ B                                                                            |
| M. ROI                           | K ÷ C                                                                            |

## Un ejemplo resuelto

**Todos los números del producto son un ejemplo**, inventado para mostrar el método. Las tarifas de Amazon son las de 2026 de la lección de tarifas.

El producto: un juego de bolsas reutilizables de silicona para alimentos. Precio $24.99. Pesa 12 oz en su caja, y la caja mide 10 × 8 × 2 pulgadas.

**Primero, el nivel de tamaño.** El lado más corto (2 pulgadas) supera las 0.75 pulgadas, así que es **estándar grande**, no estándar pequeño. El estándar grande usa el peso dimensional: 10 × 8 × 2 ÷ 139 = 1.15 lb, unas 18.4 oz. Eso es más que las 12 oz reales, así que Amazon cobra como si pesara 18.4 oz.

| Concepto                                                                        | Ejemplo    |
| ------------------------------------------------------------------------------- | ---------- |
| Precio (B)                                                                      | $24.99     |
| Coste puesto en destino (C): $2.80 de fábrica + $1.40 de transporte y aranceles | $4.20      |
| Tarifa de referencia (D): 15 % × 24.99                                          | $3.75      |
| Tarifa de preparación y envío (E): estándar grande, de 16 a 20 oz               | $5.22      |
| Colocación de entrada (F): una ubicación                                        | $0.35      |
| Almacenamiento (G): 0.093 pies cúbicos × $0.78 × 2 meses                        | $0.14      |
| Publicidad por unidad (H)                                                       | $3.00      |
| Margen para imprevistos (I): 3 % × 24.99                                        | $0.75      |
| **Costes totales (J)**                                                          | **$17.41** |
| **Beneficio (K)**                                                               | **$7.58**  |
| **Margen (L)**                                                                  | **30 %**   |
| **ROI (M)**                                                                     | **180 %**  |

Unos $7.50 por unidad después de la publicidad. Sin publicidad serían $10.58, pero casi ningún producto nuevo se vende en Amazon sin algo de publicidad al principio.

::: callout tip
Mira lo que hizo el peso dimensional: si la caja fuera 1 pulgada más delgada (10 × 8 × 1), el peso dimensional bajaría a unas 9 oz. Amazon cobraría entonces por las 12 oz reales: $4.35 en lugar de $5.22, lo que ahorra $0.87 por cada unidad. **Un embalaje más pequeño es una de las formas más fáciles de subir el beneficio de FBA.**
:::

::: image fba-how-it-works-05-d.png
El ejemplo resuelto en una imagen: adónde va cada parte del precio de $24.99. Números de ejemplo.
:::

## Hazlo paso a paso

::: step 1. Crea la pestaña y los encabezados
En tu hoja de beneficios añade una pestaña "FBA". En la fila 1 escribe los 13 encabezados de la A a la M de la tabla de arriba.

**Sabrás que funcionó cuando** de A1 a M1 estén los encabezados en orden.
:::

::: step 2. Escribe el ejemplo en la fila 2
Escribe A2 "Bolsas de silicona para alimentos", B2 24.99, C2 `=2.8+1.4`, E2 5.22, F2 0.35, G2 0.14, H2 3.

**Sabrás que funcionó cuando** la fila 2 muestre esos valores.
:::

::: step 3. Añade las fórmulas
Escribe D2 `=ROUND(0.15*B2,2)`, I2 `=ROUND(0.03*B2,2)`, J2 `=C2+D2+E2+F2+G2+H2+I2`, K2 `=B2-J2`, L2 `=K2/B2`, M2 `=K2/C2`. Da formato de porcentaje a L2 y M2. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de la fórmula, por ejemplo `=ROUND(0.15*B2;2)`.

**Sabrás que funcionó cuando** J2 sea 17.41, K2 sea 7.58, L2 sea aproximadamente 30 % y M2 sea 180 %.
:::

::: step 4. Prueba el tamaño de la caja
Copia la fila 2 en la fila 3. Cambia E3 a 4.35 (la tarifa si la caja es 1 pulgada más delgada). Mira el nuevo beneficio.

**Sabrás que funcionó cuando** K3 sea unos $0.87 más alto que K2.
:::

::: step 5. Pon un producto real
Copia la fila 2 en la fila 4. Toma un producto de la victoria rápida, saca sus tarifas de la Revenue Calculator, estima el coste puesto en destino en aproximadamente una cuarta parte del precio y sustituye los números. Compruébalo con las pautas: margen del 20 % o más, ROI del 100 % o más, precio de $15 a $50.

**Sabrás que funcionó cuando** veas si tu producto cumple las tres pautas.
:::

## Si algo sale mal

- **Tus totales difieren en unos céntimos.** Es el redondeo. Comprueba que usaste las fórmulas tal como se muestran.
- **El margen está por debajo del 20 %.** Baja el coste puesto en destino, sube el precio o elige una caja más pequeña antes de descartar la idea.

## No olvides el plan mensual

El plan Professional cuesta $39.99 al mes venda lo que venda. Con 100 ventas al mes son $0.40 por unidad; con 20 ventas son $2.00 por unidad. Añade una línea debajo de tu tabla para esto.

## Nuestras pautas para un primer producto

- **Margen de al menos el 20 %** después de la publicidad.
- **ROI de al menos el 100 %**: cada $1 de stock devuelve al menos $1 de beneficio.
- **Precio entre unos $15 y $50.** Por debajo de $15, las tarifas se comen casi todo el precio. Por encima de $50, el stock cuesta más de comprar y las devoluciones duelen más.

Son pautas de este curso, no normas de Amazon. Un producto puede funcionar fuera de ellas, pero es más arriesgado para un primer intento.

::: callout mistake
No dejes fuera la publicidad ni el margen para imprevistos para que los números queden mejor. Tu hoja está para protegerte, no para complacerte.
:::

::: check ¿Qué es el "coste puesto en destino" (landed cost)?

- [ ] Solo el precio de fábrica :: Eso deja fuera el transporte, los aranceles y la inspección.
- [x] Lo que te cuesta una unidad cuando llega a Amazon :: Correcto. Precio de fábrica más transporte, aranceles e inspección, por unidad.
      :::

::: check ¿Cómo se calcula el ROI?

- [ ] Precio ÷ coste puesto en destino :: El precio no es beneficio.
- [x] Beneficio ÷ coste puesto en destino :: Correcto. Muestra cuánto trabaja cada dólar de stock.
      :::

::: checklist Mi hoja de beneficios de FBA

- Mi pestaña de FBA tiene las 13 columnas
- Copié el ejemplo y obtuve $7.58 de beneficio y un 30 % de margen
- Sé por qué el ejemplo es estándar grande y no estándar pequeño
- Añadí una línea para la cuota del plan mensual
- Probé una caja más pequeña y vi cambiar la tarifa
  :::

::: assignment note Mi ejemplo en números
Cambia dos números del ejemplo (por ejemplo el precio y el tamaño de la caja) y escribe el nuevo beneficio, margen y ROI. ¿Qué cambio marcó la mayor diferencia?
:::
