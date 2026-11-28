---
slug: logins-payments-subscriptions
title: "Inicios de sesión, pagos y suscripciones"
summary: "Conecta los pagos de forma segura, normalmente con Stripe, pruébalos en modo de prueba y decide cómo empiezan, se renuevan y terminan las suscripciones. Con tu propia cuenta de Stripe, el IVA y los impuestos sobre ventas pasan a ser cosa tuya."
outcome: "Tu app acepta pagos de prueba y da o quita el acceso correctamente."
estCostText: "Plan del constructor con pagos (unos 20 a 50 $ al mes) más las comisiones de Stripe por cada pago"
---

::: why
Los pagos son donde los errores cuestan dinero de verdad: personas cobradas dos veces, personas que pagaron pero no pueden entrar, o personas que cancelaron y siguen pagando. Probar todos los casos antes de salir al aire protege a tus compradores y tu reputación.
:::

## Cómo funciona normalmente

1. Tu constructor se conecta a **Stripe**, una empresa de pagos. Tú creas una cuenta de Stripe a tu nombre.
2. Creas tus **productos y precios** (por ejemplo 9 $ al mes, o 79 $ al año) en Stripe.
3. El constructor añade un proceso de pago. Cuando alguien paga, la app lo marca como suscrito.
4. Cuando cancela o un pago falla, la app le quita el acceso en el momento adecuado.

Cada constructor lo hace de forma distinta. Base44, por ejemplo, necesita su plan Builder o superior, te empieza en modo de prueba y solo ejecuta el pago en la app publicada.

## Prueba cada caso (en modo de prueba)

| Caso                         | Qué debería pasar                                                          |
| ---------------------------- | -------------------------------------------------------------------------- |
| Una persona nueva paga       | Obtiene acceso de inmediato y recibe un recibo                             |
| La persona cancela           | Mantiene el acceso hasta el final del periodo pagado y luego lo pierde     |
| El pago falla                | Recibe un mensaje; el acceso termina tras el periodo de gracia que elijas  |
| Reembolso                    | Se le quita el acceso y se devuelve el dinero                              |
| La persona cambia de plan    | El precio y el acceso se actualizan correctamente                          |

## Impuestos: una diferencia importante

Con Payhip, los impuestos de los productos digitales se gestionan por ti. **Con tu propia cuenta de Stripe, el vendedor eres tú**, así que las normas del IVA de la UE, el IVA del Reino Unido y los impuestos sobre ventas de EE. UU. se aplican directamente a ti. Opciones:

- comprueba qué herramientas de impuestos ofrece tu proveedor de pagos (Stripe tiene funciones de pago para impuestos)
- consulta a un asesor fiscal antes de salir al aire
- mantén los precios sencillos y los registros en orden

## Tiendas de apps

Si más adelante publicas en la App Store de Apple o en Google Play, sus normas de compras dentro de la app se aplican al contenido digital. La documentación de Base44 dice que, por ahora, no se venda contenido digital en apps de tiendas. Empieza con una app web que la gente abra en el navegador.

::: callout warning
Nunca pegues claves secretas de pago en mensajes de chat, páginas públicas ni en la parte visible de la app. Deja que la integración del constructor las guarde, y usa claves restringidas solo donde la documentación lo indique.
:::

## Hazlo, paso a paso

::: step 1. Configura Stripe y tus precios

1. Crea una cuenta de Stripe en stripe.com con tu nombre o el de tu negocio, y déjala en modo de prueba (el interruptor del modo de prueba está en el panel).
2. En Stripe, ve a **Product catalogue** (Catálogo de productos), haz clic en **Add product** (Añadir producto) y crea tu plan, por ejemplo "Mensual, 9 $, recurrente" y "Anual, 79 $, recurrente".
3. En tu constructor, sigue sus pasos de integración con Stripe para que se conecte a tu cuenta; nunca pegues claves secretas en el chat.

**Sabrás que funcionó cuando** tus precios aparezcan en el modo de prueba de Stripe y el constructor indique que Stripe está conectado.
:::

::: step 2. Publica y prueba un pago nuevo

1. Publica la app (muchos constructores solo ejecutan el pago en la versión publicada).
2. Regístrate con una cuenta de prueba nueva y paga con la tarjeta de prueba de Stripe 4242 4242 4242 4242, cualquier fecha futura y cualquier código de 3 cifras.
3. Comprueba que obtienes acceso de inmediato y que el pago aparece en Stripe, en **Payments** (Pagos).

**Sabrás que funcionó cuando** el pago de prueba aparezca en Stripe y la persona de prueba tenga acceso.
:::

::: step 3. Prueba cancelar, un pago fallido, un reembolso y un cambio de plan

1. Cancela la suscripción de prueba desde la página de cuenta de la app y comprueba que el acceso dura hasta el final del periodo.
2. Usa la tarjeta de prueba de Stripe para un pago rechazado (aparece en la documentación de pruebas de Stripe) y comprueba que la persona recibe un mensaje.
3. Reembolsa un pago de prueba en Stripe y cambia a una persona de prueba de mensual a anual; comprueba que el acceso y el precio se actualizan cada vez.

**Sabrás que funcionó cuando** los cinco casos de la tabla se hayan comportado bien y estén escritos en tu registro de pruebas.
:::

::: step 4. Planifica los impuestos y los límites de las tiendas de apps

1. Escribe una nota: "Con mi propia cuenta de Stripe, yo soy el vendedor a efectos de IVA e impuestos sobre ventas."
2. Mira las herramientas de impuestos de Stripe o reserva una llamada breve con un asesor fiscal antes de pasar al modo real.
3. Decide lanzar como app web, no en tiendas de apps, por ahora.

**Sabrás que funcionó cuando** tengas un plan de impuestos escrito antes de salir al aire.
:::

## Si algo sale mal

- **El pago no se abre:** comprueba que estás probando la app publicada, no la vista previa.
- **La persona pagó pero no tiene acceso:** pide al constructor que revise cómo marca a las personas como suscritas después del pago y vuelve a probar.
- **Una persona que canceló sigue con acceso cuando termina el periodo:** arréglalo antes de salir al aire; es un error frecuente.
- **No tienes claro lo de los impuestos:** no pases al modo real hasta haber preguntado a un asesor; esto no es asesoramiento fiscal.

::: checklist Antes de continuar

- Los pagos funcionan en modo de prueba en los cinco casos
- Sé que los impuestos son cosa mía con mi propia cuenta de Stripe
- Lanzaré como app web, no en tiendas de apps
  :::

::: assignment note Registro de pruebas
Haz los cinco casos de prueba y escribe qué pasó en cada uno. Arregla cualquier caso que no se comportara bien.
:::

Esta lección es información general, no asesoramiento fiscal ni legal.
