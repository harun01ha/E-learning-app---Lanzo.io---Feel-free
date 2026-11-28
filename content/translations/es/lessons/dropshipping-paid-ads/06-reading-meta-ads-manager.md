---
slug: reading-meta-ads-manager
title: "Meta: leer Ads Manager"
summary: "Aprende las pocas columnas que importan, en el orden en que ocurre una venta, y practica con un informe de ejemplo."
outcome: "Has configurado tus columnas de Ads Manager y has leído correctamente un informe de ejemplo."
estCostText: "Gratis"
---

::: why
Ads Manager muestra decenas de números. Los principiantes se fijan en los equivocados (me gusta, alcance) y toman malas decisiones. Lee los números en el orden en que ocurre una venta y verás exactamente **dónde** abandona la gente: en el vídeo, en la página de producto o en el pago.
:::

## Antes de empezar

- **Tu pestaña Plan de prueba** con tu punto de equilibrio, tu objetivo y tus reglas de parada.
- **Acceso a Ads Manager.** Si tus anuncios todavía no se han publicado, puedes crear ya el conjunto de columnas "Test" y practicar con el informe de ejemplo.
- **15 minutos.**

## Las columnas, en el orden en que ocurre una venta

Crea un conjunto de columnas personalizado (**Columns → Customise columns**, Columnas → Personalizar columnas) con estas y guárdalo como "Test":

| Columna                                                          | Qué significa                        | Te habla de                           |
| ---------------------------------------------------------------- | ------------------------------------ | ------------------------------------- |
| Amount spent (Importe gastado)                                   | Dinero gastado                       | -                                     |
| Impressions (Impresiones)                                        | Veces que se mostraron tus anuncios  | -                                     |
| CPM                                                              | Coste por cada 1.000 impresiones     | Lo caro que es el público             |
| Link clicks (Clics en el enlace)                                 | Clics a tu tienda                    | El vídeo                              |
| CTR (link click-through rate) (porcentaje de clics en el enlace) | Clics en el enlace ÷ impresiones     | **El vídeo y el gancho**              |
| CPC (cost per link click) (coste por clic en el enlace)          | Gasto ÷ clics en el enlace           | El vídeo                              |
| Landing page views (Visitas a la página de destino)              | Clics en los que la página sí cargó  | La velocidad de la página             |
| Adds to cart (Añadidos al carrito)                               | Visitantes que añadieron el producto | **La página de producto y el precio** |
| Checkouts initiated (Pagos iniciados)                            | Visitantes que empezaron el pago     | El coste de envío, la confianza       |
| Purchases (Compras)                                              | Pedidos completados                  | **El pago y la confianza**            |
| Cost per purchase (Coste por compra)                             | Gasto ÷ compras                      | Compáralo con tu PE                   |
| Purchase ROAS (ROAS de compras)                                  | Valor de las compras ÷ gasto         | Compáralo con tu ROAS de equilibrio   |

## Prepara tu vista

::: step 1. Crea el conjunto de columnas "Test"

1. Abre **Ads Manager** y ve al nivel **Ads** (Anuncios).
2. Haz clic en **Columns** (Columnas) y elige **Customise columns** (Personalizar columnas).
3. Marca las doce columnas de la tabla de arriba y desmarca el resto.
4. Haz clic en **Save as preset** (Guardar como ajuste predefinido) y llámalo **Test**.

**Sabrás que funcionó cuando** puedas elegir "Test" en cualquier momento y ver exactamente esas columnas.
:::

::: step 2. Fija el rango de fechas

1. Haz clic en el selector de fechas y elige **Last 3 days** (Últimos 3 días) (o **Last 7 days**, Últimos 7 días, cuando la prueba tenga una semana).
2. Mira **Today** (Hoy) solo para detectar un problema, como un anuncio que gasta rápido sin clics.

**Sabrás que funcionó cuando** decidas con al menos tres días de datos.
:::

## Practica con un informe de ejemplo

Son **números inventados** para practicar, con un coste de equilibrio por compra (PE) de $21 y un objetivo de $14.

| Anuncio                | Gastado | CTR del enlace | CPC   | Añadidos al carrito | Compras | Coste por compra |
| ---------------------- | ------- | -------------- | ----- | ------------------- | ------- | ---------------- |
| A: gancho de problema  | $42     | 0.4%           | $2.80 | 1                   | 0       | -                |
| B: gancho de mostrarlo | $45     | 1.6%           | $0.70 | 9                   | 3       | $15.00           |
| C: gancho de pregunta  | $38     | 1.4%           | $0.85 | 6                   | 0       | -                |

Cómo leerlo:

- **Anuncio A:** CTR muy bajo y clics caros. El vídeo no detiene a la gente. Ha gastado 2 × PE sin ninguna compra: **apágalo** (mira "Presupuesto y reglas de parada antes de gastar").
- **Anuncio B:** buen CTR, clics baratos y un coste por compra de $15, por debajo del PE y cerca del objetivo. **Déjalo activo** y no lo toques.
- **Anuncio C:** buenos clics y añadidos al carrito, pero todavía ninguna compra tras $38. Cerca de 2 × PE ($42). Algo pasa en el pago (¿coste de envío? ¿confianza?). Revisa el pago en tu móvil. Si llega a $42 sin ninguna compra, apágalo.

::: callout tip
Usa el **rango de fechas** con cuidado. Mira "Hoy" para detectar problemas, pero decide con "Últimos 3 días" o "Últimos 7 días". Un solo día son muy pocos datos.
:::

::: callout warning
Los números de Meta y los de Shopify no coincidirán exactamente. Meta puede contar una compra días después de que alguien viera el anuncio, y algunos visitantes no se registran (cookies, ajustes de privacidad). Tus ventas **reales** están en Shopify. Usa Meta para comparar anuncios entre sí; usa Shopify para el dinero.
:::

::: callout mistake
No juzgues un anuncio por los me gusta, los comentarios ni el alcance. Un vídeo gracioso puede conseguir miles de me gusta y cero ventas.
:::

## Lee tu propio informe

::: step 3. Aplica tus reglas de parada una vez al día

1. Abre Ads Manager a la misma hora todos los días, con las columnas **Test**.
2. Para cada anuncio, anota en tu pestaña Plan de prueba el importe gastado, el CTR del enlace, el coste por compra y las compras.
3. Compara con tus reglas de parada **en dólares**. Apaga un anuncio solo cuando una regla lo diga.
4. Si un anuncio tiene buenos clics y añadidos al carrito pero ninguna compra, revisa tu pago en el móvil.

**Sabrás que funcionó cuando** cada decisión que tomaste hoy coincida con una de tus reglas escritas.
:::

## Si algo sale mal

- **Falta una columna.** Algunas columnas solo aparecen cuando el píxel ha registrado ese evento. Mira primero Test events.
- **Meta muestra más compras que Shopify.** Meta puede contar una compra días después de que alguien viera el anuncio. Fíate de Shopify para el dinero y de Meta para comparar anuncios.
- **Quieres cambiar algo después de un mal día.** No lo hagas. Espera a tu regla de parada.
- **Todo se ve mal.** Eso también es un resultado. Sigue tus reglas de parada y usa la fase "Lanza y lee los números" para decidir qué probar después.

::: checklist Antes de terminar

- Un conjunto de columnas guardado llamado Test con las doce columnas
- Decido con al menos tres días de datos
- Cada anuncio se compara con mis reglas de parada escritas
- Sé qué columna señala la página de producto
  :::

::: assignment note Lee el informe
Crea el conjunto de columnas "Test" en Ads Manager. Después, para el informe de ejemplo de arriba, escribe con tus palabras qué harías con cada anuncio y por qué. Escribe qué columna te diría si tu página de producto tiene un problema.
:::
