---
slug: how-money-moves
title: "Cómo se mueve el dinero y cuándo te pagan"
summary: "Sigue un pedido desde la tarjeta del cliente hasta tu banco y mira por qué necesitas tener dinero antes de ganarlo."
outcome: "Puedes dibujar el flujo del dinero de un pedido y conoces tu brecha de caja."
estCostText: Gratis
---

::: why
Los vendedores nuevos suelen sorprenderse de quedarse sin dinero mientras entran ventas. Pasa porque pagas los anuncios y a los proveedores antes de que tu proveedor de pagos te pague a ti. Ver el flujo ahora evita ese susto.
:::

## Un pedido, paso a paso

::: step 1. Pagas los anuncios
Las plataformas de anuncios cobran en tu tarjeta a medida que gastas, normalmente cada pocos días o cuando llegas a un límite de facturación. Este dinero sale **antes** de que nadie compre.
:::

::: step 2. El cliente paga
El cliente paga el precio completo en tu tienda. El dinero va a tu **proveedor de pagos** (por ejemplo Shopify Payments o PayPal), no directamente a tu banco.
:::

::: step 3. El proveedor de pagos se queda su comisión
Un porcentaje más una pequeña cantidad fija por pedido. Vender a otro país suele costar extra.
:::

::: step 4. Pagas al proveedor
Pagas el producto y el envío de inmediato, con tu propia tarjeta o saldo, para que el pedido pueda salir.
:::

::: step 5. El proveedor de pagos te transfiere el dinero
Después de unos días hábiles, el proveedor de pagos envía el dinero a tu banco. Las cuentas nuevas pueden tener esperas más largas o dinero retenido como reserva de seguridad.
:::

::: step 6. Parte del dinero vuelve a salir
Los reembolsos, las devoluciones y los **contracargos** (cuando un cliente le pide a su banco que revierta un pago) salen de tu saldo, a veces semanas después.
:::

::: image ecommerce-foundations-02-d.png
El dinero que sale (naranja) ocurre antes de la transferencia (verde). El recuadro de líneas discontinuas es tu brecha de caja.
:::

## Tu brecha de caja

Durante un tiempo, el dinero sale (anuncios, proveedor) antes de que entre (transferencias). Esa diferencia es tu **brecha de caja**. Si las ventas crecen rápido, la brecha también crece. Por eso tu presupuesto tiene que cubrir los gastos de varios días por adelantado, no solo de un pedido.

::: callout warning
Un contracargo te cuesta la venta **y** normalmente una comisión del proveedor de pagos. Si tienes demasiados, pueden cerrarte la cuenta de pagos. Páginas de producto claras, plazos de entrega honestos y respuestas rápidas son la mejor protección, y las próximas lecciones lo explican.
:::

::: callout tip
Usa una tarjeta bancaria aparte para el negocio desde el primer día. Hace mucho más fácil llevar tus números, tus impuestos y tu estrés.
:::

::: check ¿Por qué una tienda puede quedarse sin dinero mientras entran ventas?

- [ ] Los clientes pagan tarde :: Los clientes pagan cuando hacen el pedido.
- [x] Los anuncios y los proveedores se pagan antes de que el proveedor de pagos te transfiera el dinero :: Correcto. Esa diferencia es tu brecha de caja, y crece cuando crecen las ventas.
      :::

::: check ¿Qué te cuesta un contracargo?

- [ ] Nada, lo paga el banco :: El dinero sale de tu saldo.
- [x] La venta y, normalmente, también una comisión :: Correcto. Si tienes demasiados, pueden cerrarte la cuenta de pagos.
      :::

## Hazlo, paso a paso

::: step 1. Construye el flujo en una hoja
Abre Google Sheets o Excel y escribe estos encabezados en la fila 1: Paso, Día, Dinero que sale, Dinero que entra, Saldo. Esto sigue lo que pasa en tu propia cuenta bancaria con un pedido de $40. Rellena tres filas: "Anuncios" el día 0 con $12 de salida; "Proveedor" el día 1 con $18 de salida; "Transferencia" el día 4 con un dinero que entra de `=40-(40*0.029+0.3)`, que son $38.54 (el proveedor de pagos se queda su comisión de $1.46 y te paga el resto). Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula.

**Sabrás que funcionó cuando** tengas tres filas con un día y una cantidad cada una.
:::

::: step 2. Añade las fórmulas del saldo
En E2 escribe `=D2-C2`. En E3 escribe `=E2+D3-C3` y copia esa fórmula hacia abajo hasta la fila 4. (Deja las celdas vacías de las columnas Dinero que sale y Dinero que entra como 0.)

**Sabrás que funcionó cuando** la columna Saldo muestre -12, luego -30 y luego 8.54.
:::

::: step 3. Encuentra tu brecha de caja
Mira el número más bajo de la columna Saldo: $30 por debajo de cero el día 1. Es lo máximo que tienes fuera a la vez para este pedido, antes de que llegue la transferencia. Escríbelo debajo de la tabla: "Mi brecha de caja para un pedido es de $___".

**Sabrás que funcionó cuando** hayas escrito un número. Para 10 pedidos en los mismos días, multiplícalo por 10: una brecha de caja de $300 muestra lo que hace crecer el negocio.
:::

::: step 4. Busca tu propio calendario de transferencias
Si ya tienes un proveedor de pagos (Shopify Payments, PayPal), abre sus ajustes de transferencias y mira cuántos días tarda. Si no, escribe "para comprobar cuando lo abra". Más adelante cambia el día 4 por tu número real.

**Sabrás que funcionó cuando** tu hoja tenga un día de transferencia real o una nota para comprobarlo.
:::

## Si algo sale mal

- **El saldo nunca se queda en negativo.** Puede que hayas dejado fuera los anuncios o al proveedor. Añádelos en los días 0 y 1.
- **Una fórmula muestra un error.** Comprueba que cada fórmula empiece con `=` y que las celdas D y C tengan números, no texto.

::: assignment note Dibuja el flujo
En papel o en una nota, dibuja los seis pasos de arriba para un pedido imaginario de $40. Marca qué pasos sacan dinero y cuáles lo meten, y más o menos en qué día ocurre cada uno. Escribe una frase sobre dónde está tu brecha de caja.
:::
