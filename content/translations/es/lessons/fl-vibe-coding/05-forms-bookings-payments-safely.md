---
slug: forms-bookings-payments-safely
title: Formularios, reservas y pagos sin filtrar secretos
summary: Cómo añadir formularios de contacto, reservas y pagos con servicios de confianza en vez de código propio, cómo funcionan las claves secretas y lo básico de privacidad con datos personales.
outcome: Tu web de práctica tiene un formulario o enlace de reservas que funciona con un servicio de confianza, sin secretos en el código de la web.
estCostText: Suelen bastar los planes gratuitos
---

::: why
Los formularios, las reservas y los pagos son lo que convierte una web en una herramienta de negocio, y también donde ocurren la mayoría de las filtraciones de datos. Usar servicios de confianza y saber qué claves deben mantenerse secretas te permite añadir estas funciones de forma segura siendo principiante.
:::

## Usa primero servicios de confianza

| Función                | Enfoque seguro para principiantes                                                                                                   |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Formulario de contacto | El formulario integrado del constructor de webs, o un servicio de formularios de confianza que envíe un correo al propietario       |
| Reservas               | Enlazar o incrustar el sistema de reservas que ya tiene el cliente (páginas de reserva con calendario, software de clínicas)        |
| Pagos                  | Enlaces de pago o páginas de pago del proveedor de pagos (Stripe, PayPal, Shopify) en vez de gestionar tú los datos de las tarjetas |
| Newsletter             | Incrustar el formulario de suscripción de la herramienta de email marketing del cliente                                             |

Estas empresas tienen la seguridad y el cumplimiento normativo como su trabajo principal. Tu trabajo es conectarlas bien.

## Las claves secretas, en palabras sencillas

Muchos servicios te dan **claves** (códigos largos) para conectarlos.

- **Las claves públicas** están pensadas para ir en el código de la web. Solo son seguras si las reglas de acceso del servicio están bien configuradas.
- **Las claves secretas** dan acceso total. **Nunca deben estar en el código de una web que los visitantes descargan.** La documentación de Supabase, por ejemplo, dice que nunca uses su clave secreta en el navegador porque se salta todas las reglas de acceso.

Si un constructor de IA te pide pegar una clave secreta, comprueba dónde la pone. Debe ir en los ajustes seguros de la herramienta para uso en el servidor (suelen llamarse "variables de entorno" o "secretos"), nunca en el código de una página.

::: callout warning
Si tu proyecto guarda datos en una base de datos, cada tabla a la que pueda llegar la web necesita reglas de acceso. Supabase las llama Row Level Security y recomienda activarlas en cada tabla de un esquema expuesto. Sin reglas, cualquier desconocido podría leer o cambiar los datos. Por eso consideramos las bases de datos propias como ámbar o rojas para principiantes.
:::

## Lo básico de privacidad (información general)

Cuando un formulario recoge nombres, correos o teléfonos:

- Recoge solo lo necesario.
- Pon una nota breve junto al formulario que diga qué pasa con los datos, con un enlace a la política de privacidad del cliente.
- En la UE se aplica el RGPD (GDPR). El cliente es responsable de su política de privacidad; tú te aseguras de que el formulario coincida con ella.
- Comprueba que los mensajes del formulario llegan solo al correo o a la herramienta del cliente, no a los tuyos.

## Pruébalo

1. Envía el formulario con tus propios datos. ¿Le llegó al propietario?
2. Prueba a enviarlo vacío, con un formato de correo incorrecto y con un mensaje larguísimo.
3. Haz clic en los enlaces de reserva y de pago desde un móvil.
4. Pregunta a la IA: "Haz una lista de cada clave o contraseña de este proyecto y dónde está guardada." Revisa las que encuentre.

## Hazlo, paso a paso

::: step 1. Elige servicios de confianza

1. Usa servicios de confianza para formularios, reservas y pagos, por ejemplo un servicio de formularios, una herramienta de reservas y los enlaces de pago de Stripe (Payment Links).
2. Evita construir tu propio código de inicio de sesión o de pagos.
3. Anótalos en tu plan de construcción.

**Sabrás que funcionó cuando** los servicios de confianza estén elegidos.
:::

::: step 2. Mantén los secretos a salvo

1. Las claves públicas pueden ir en el código de la web solo si las reglas de acceso están bien configuradas.
2. Las claves secretas nunca deben estar en el código de la web que descargan los visitantes.
3. Guarda los secretos en los ajustes de secretos de la herramienta.

**Sabrás que funcionó cuando** no haya ninguna clave secreta en el código de la web.
:::

::: step 3. Añade lo básico de privacidad

1. Añade una nota de privacidad en los formularios.
2. Recoge solo lo que necesitas.
3. Comprueba que los visitantes de la UE están cubiertos (RGPD).

**Sabrás que funcionó cuando** los formularios tengan una nota de privacidad.
:::

::: step 4. Prueba

1. Envía con tus datos y revisa la bandeja de entrada.
2. Prueba con campos vacíos, un correo incorrecto y mensajes largos.
3. Pide a la IA que enumere cada clave y dónde está guardada, y compruébalo.

**Sabrás que funcionó cuando** todas las pruebas pasen.
:::

## Si algo sale mal

- **El formulario no se envía:** revisa los ajustes del servicio.
- **Hay una clave secreta en el código:** quítala y cambia la clave por una nueva.
- **El enlace de reservas no funciona en el móvil:** prueba el contenido incrustado.
- **La prueba de pago falla:** usa el modo de prueba.

::: checklist Funciones añadidas con seguridad

- El formulario, la reserva o el pago usa un servicio de confianza
- No hay claves secretas en el código de la web
- Nota de privacidad junto al formulario
- Formulario probado, también con datos incorrectos
  :::

::: assignment note Añade una función
Añade un formulario de contacto o un enlace de reservas a tu web de práctica con un servicio de confianza. Anota qué servicio usaste, dónde se guarda cada clave y adónde van los mensajes.
:::
