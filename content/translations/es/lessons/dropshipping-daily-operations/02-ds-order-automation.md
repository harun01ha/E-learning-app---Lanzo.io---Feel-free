---
slug: ds-order-automation
title: "Automatización de pedidos con DSers o AutoDS"
summary: "Envía los pedidos a los proveedores con un clic o de forma automática, sincroniza el seguimiento con Shopify y fija reglas de seguridad para riesgo, stock y precio."
outcome: "Un pedido de prueba ha ido de Shopify al proveedor y su seguimiento ha vuelto, con las reglas de seguridad activadas."
estCostText: "Hay planes gratuitos; los de pago, desde unos $20 al mes [verify]"
---

::: why
Hacer cada pedido a mano funciona con 5 pedidos a la semana, no con 50. Copiar direcciones provoca entregas equivocadas, y los números de seguimiento olvidados generan mensajes de "¿dónde está mi pedido?". Las apps de dropshipping hacen los pedidos y sincronizan el seguimiento por ti, pero necesitan reglas de seguridad para que nunca vendan productos sin stock ni envíen a pérdida.
:::

## Antes de empezar

- **Un producto ya vinculado a un proveedor.** Lo hiciste al crear tu tienda.
- **Tu panel de Shopify** y una cuenta en tu plataforma de proveedores (por ejemplo AliExpress para DSers).
- **Un método de pago** para el proveedor. Usa una tarjeta con un límite que te parezca cómodo, no tu tarjeta principal.
- **Unos 45 minutos**, y un pedido real para probar (puedes comprar tu propio producto).

## Qué automatizar

| Tarea                           | Qué buscar en los ajustes de la app                                            |
| ------------------------------- | ------------------------------------------------------------------------------ |
| Hacer pedidos al proveedor      | Primero pedidos en bloque ("place all"); pedidos automáticos solo más adelante |
| Seguimiento de vuelta a Shopify | Sincronización automática del seguimiento, avisando al cliente                 |
| Cambios de stock                | Una alerta o un "agotado" automático cuando el stock del proveedor es cero     |
| Cambios de precio               | Una alerta, o una actualización automática con una regla de margen mínimo      |
| Asignación de variantes         | Cada variante de Shopify vinculada a la variante exacta del proveedor          |

## Hazlo, paso a paso

::: step 1. Elige una app e instálala
Abre la Shopify App Store desde tu panel (**Apps**, luego **Shopify App Store**), busca la app que mejor funcione con tu proveedor (DSers para AliExpress; AutoDS o Spocket para otras redes) e instálala. Sigue su inicio de sesión para conectar tu cuenta de proveedor.

**Sabrás que funcionó cuando** la app se abra dentro de tu panel de Shopify y muestre tus productos.
:::

::: step 2. Asigna cada variante
Abre un producto en la app. En cada variante (talla, color) comprueba que apunta a la misma variante del proveedor y que el **método de envío** coincide con lo que promete tu tienda. Si tu página dice de 7 a 12 días, no dejes seleccionado el método más barato y lento.

**Sabrás que funcionó cuando** cada variante muestre una variante del proveedor con el color y la talla correctos, y un método de envío que tú elegiste.
:::

::: step 3. Envía un pedido de prueba
Haz un pedido real de tu propio producto con tu propia dirección. En la app, abre la lista de pedidos y envía ese pedido al proveedor con un clic (en bloque o "place order"). Todavía no actives los pedidos automáticos.

**Sabrás que funcionó cuando** la plataforma del proveedor muestre el pedido con tu dirección y la variante correcta.
:::

::: step 4. Comprueba que el seguimiento vuelve
Espera a que el proveedor lo envíe. Cuando lo haga, abre el pedido en Shopify y busca el número de seguimiento en la sección de preparación del pedido (fulfillment). Comprueba que te llegó el correo de envío.

**Sabrás que funcionó cuando** el número de seguimiento aparezca en el pedido de Shopify sin que lo escribas tú.
:::

::: step 5. Fija las reglas de seguridad
En los ajustes de la app, activa, en este orden:

1. **Alertas de stock.** Que te avise u oculte el producto cuando el stock del proveedor sea cero.
2. **Alertas de precio.** Que te avise cuando cambie el coste del proveedor; escribe al lado tu margen mínimo de tu hoja de beneficios.
3. **Revisión antes de pedir.** Cualquier pedido marcado como de riesgo (mira la lección de Shopify Flow) o con una dirección incompleta se queda retenido para que lo revises.

**Sabrás que funcionó cuando** puedas nombrar cada ajuste de seguridad y saber dónde está en la app.
:::

::: step 6. Decide sobre los pedidos automáticos
Mantén los pedidos en bloque con un clic durante los primeros 20 pedidos. Pasa a los pedidos automáticos solo cuando hayas visto que 20 pedidos llegan al proveedor con la variante y la dirección correctas.

**Sabrás que funcionó cuando** hayas escrito la fecha o el número de pedidos en que harás el cambio.
:::

## Si algo sale mal

- **Se pidió la variante equivocada.** La asignación está mal. Corrígela, contacta con el proveedor de inmediato y díselo al cliente.
- **El seguimiento nunca vuelve.** Revisa primero el tiempo de preparación del proveedor. Después comprueba que el ajuste de sincronización del seguimiento está activado. Como último recurso, copia el número a mano.
- **La app te pide mejorar de plan.** Empieza con el plan gratuito; paga solo cuando tu volumen de pedidos lo necesite y compara el precio con el tiempo que te ahorra.

::: callout mistake
Dejar los pedidos automáticos con el método de envío más barato cuando tu página de producto promete una entrega más rápida. Haz que el método de envío coincida con lo que prometiste.
:::

::: checklist Automatización de pedidos

- Un pedido de prueba llegó al proveedor
- El seguimiento volvió a Shopify
- Asignación de variantes y envío revisada
- Las reglas de stock y precio están activadas
- Los pedidos de riesgo se retienen para revisión
  :::

::: assignment note Mi automatización
Escribe la app que elegiste, las reglas que activaste y los minutos por semana que esperas ahorrar.
:::
