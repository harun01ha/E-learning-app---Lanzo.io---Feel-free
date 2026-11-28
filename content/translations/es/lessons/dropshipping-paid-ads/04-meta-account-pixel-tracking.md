---
slug: meta-account-pixel-tracking
title: "Meta: cuenta de empresa, píxel y seguimiento"
summary: "Configura tus herramientas de empresa de Meta, conecta tu tienda con la app oficial de Meta para Shopify y comprueba que las compras se registran."
outcome: "Tu cartera de empresa de Meta, tu cuenta de anuncios y tu píxel están configurados, y una prueba demuestra que se registran las visitas a páginas, los añadidos al carrito y las compras."
estCostText: "Gratis (solo pagas por los anuncios)"
---

::: why
Los anuncios solo mejoran si la plataforma sabe **quién compró**. El píxel y su conexión con el servidor le dicen a Meta cuándo un visitante añade al carrito y compra, para que pueda encontrar más gente como él, y para que tus informes muestren el coste real por compra. Sin un seguimiento que funcione, los números de tu prueba son suposiciones.
:::

## Antes de empezar

- **Tu correo de marca**, tu acceso a Facebook con el **inicio de sesión en dos pasos** activado y una **tarjeta de pago** para la cuenta de anuncios (no se cobra nada hasta que los anuncios se publican).
- **Tus recursos:** logo, nombre de marca, enlace de la tienda y tu cuenta profesional de Instagram.
- **Un ordenador.** Estas pantallas son mucho más fáciles en un ordenador.
- **Los pagos y las políticas de tu tienda** de la fase "Construye la tienda": Meta revisa la tienda, y la política de privacidad debe decir que compartes datos con Meta.
- **Unos 45 minutos.** Algunas aprobaciones tardan más; puedes terminar otras lecciones mientras esperas.

## Las piezas

| Pieza                      | Qué es                                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **Página de Facebook**     | La página de tu marca. Los anuncios se publican en su nombre                                                                        |
| **Cuenta de Instagram**    | La cuenta profesional de tu marca de la lección "Reutilizar en Instagram Reels y YouTube Shorts", conectada a la Página             |
| **Cartera de empresa**     | El contenedor de Meta para tu Página, tu cuenta de anuncios, tu píxel y tus personas (antes llamado Business Manager)               |
| **Cuenta de anuncios**     | Donde viven las campañas y donde se cobra tu tarjeta                                                                                |
| **Píxel (conjunto de datos)** | Registra lo que hacen los visitantes en tu tienda                                                                                |
| **Conversions API**        | Envía los mismos eventos desde los servidores de Shopify, para que los bloqueadores de anuncios no puedan ocultarlos                 |

## Configúralo

::: step 1. Crea la Página y la cartera de empresa [screenshot 7-4-a.png]
Crea una Página de Facebook con el nombre de tu marca, el logo y el enlace de la tienda. Después crea una cartera de empresa en Meta Business Suite y añade la Página y tu cuenta de Instagram.

**Sabrás que funcionó cuando** tu cartera de empresa muestre tu Página y tu cuenta de Instagram.
:::

::: step 2. Crea la cuenta de anuncios
En los ajustes de la cartera de empresa, crea una cuenta de anuncios. Usa la **moneda de tu tienda** y **tu zona horaria**. Añade un método de pago. Activa el inicio de sesión en dos pasos en tu cuenta de Facebook.

**Sabrás que funcionó cuando** la cuenta de anuncios aparezca en tu cartera de empresa con la moneda de tu tienda y tu zona horaria. Comprueba ambas antes de guardar.
:::

::: step 3. Instala la app de Meta en Shopify [screenshot 7-4-b.png]
En Shopify, añade el canal de ventas **Facebook & Instagram** (la app oficial de Meta). Conecta tu cuenta de Facebook, tu cartera de empresa, tu Página, tu cuenta de Instagram y tu cuenta de anuncios. Deja que cree o conecte un píxel.

**Sabrás que funcionó cuando** la app muestre como conectados tu Página, tu cuenta de Instagram, tu cuenta de anuncios y un píxel (conjunto de datos).
:::

::: step 4. Elige el nivel de uso compartido de datos
En Shopify: **Sales channels → Facebook & Instagram → Settings → Data sharing settings** (Canales de venta → Facebook & Instagram → Configuración → Ajustes de uso compartido de datos). Activa el uso compartido de datos y elige un nivel. **Enhanced** (Mejorado) o **Maximum** (Máximo) añaden la Conversions API, que envía las compras de servidor a servidor, así que los bloqueadores de anuncios del navegador no pueden bloquearlas. Asegúrate de que tu política de privacidad diga que compartes datos con Meta (mira "Páginas de políticas").

**Sabrás que funcionó cuando** el uso compartido de datos aparezca activado, con el nivel que elegiste.
:::

::: step 5. Verifica tu dominio
En los ajustes de la cartera de empresa, en seguridad de marca, verifica el dominio de tu tienda. La app de Shopify puede ayudarte. Demuestra a Meta que la tienda es tuya.

**Sabrás que funcionó cuando** el dominio aparezca como verificado en los ajustes de tu cartera de empresa.
:::

## Comprueba que el seguimiento funciona

::: step 6. Prueba con una visita real
Abre **Events Manager** (Administrador de eventos) en Meta y elige tu píxel. Usa **Test events** (Eventos de prueba): abre tu tienda desde el enlace que te da, mira el producto, añade al carrito, empieza el pago y haz un pedido de prueba (mira "Pagos, ajustes de impuestos y un pedido de prueba"). Cada evento debería aparecer en unos minutos.

También puedes comprobarlo desde el navegador: instala la extensión **Pixel Helper** de Meta, abre la página de tu producto, añade al carrito y mira qué eventos informa. También muestra si el píxel se carga dos veces.

**Sabrás que funcionó cuando** los cinco eventos de la tabla de abajo aparezcan en Test events.
:::

| Evento           | Cuándo se activa              | ¿Debes verlo?                  |
| ---------------- | ----------------------------- | ------------------------------ |
| PageView         | Carga cualquier página        | Sí                             |
| ViewContent      | Carga la página de producto   | Sí                             |
| AddToCart        | Se hace clic en añadir al carrito | Sí                         |
| InitiateCheckout | Se abre el pago               | Sí                             |
| Purchase         | Se completa el pedido         | **Sí, el más importante**      |

::: callout warning
No instales un segundo píxel de Meta a mano ni con otra app "por si acaso". Dos píxeles que cuentan la misma compra hacen que tus números sean incorrectos. Usa solo la app oficial de Meta.
:::

::: callout mistake
En la UE y el Reino Unido, el aviso de cookies (mira "Privacidad, cookies y la lista de lanzamiento") hace que algunos visitantes no se registren hasta que aceptan. Durante tu prueba, acepta las cookies cuando compruebes los eventos, o pensarás que el seguimiento está roto.
:::

## Si algo sale mal

- **No aparece ningún evento en Test events.** Desactiva los bloqueadores de anuncios para tu tienda, acepta las cookies en tu navegador y espera unos minutos. Después inténtalo de nuevo desde el enlace que te da Test events.
- **Purchase no aparece, pero los demás eventos sí.** Haz un nuevo pedido de prueba y complétalo del todo. El modo de prueba de Shopify Payments debe estar activado mientras pruebas y **desactivado** cuando termines.
- **El píxel se carga dos veces.** Hay otra app o un código pegado a mano instalado. Quita el que sobra y deja la app oficial de Meta.
- **Tu cuenta está restringida o rechazan una solicitud.** Lee el motivo que muestra la herramienta, arregla la tienda (políticas, datos de contacto, pago que funcione) y pide una revisión una sola vez.
- **No encuentras un ajuste.** Meta cambia los nombres de los menús a menudo. Busca el nombre del ajuste en el Centro de ayuda para empresas, o busca la etiqueta más parecida.

::: checklist Antes de terminar

- Página, cuenta de Instagram y cartera de empresa conectadas
- Cuenta de anuncios en la moneda y la zona horaria de mi tienda, con un método de pago y el inicio de sesión en dos pasos
- App de Meta para Shopify conectada, un solo píxel
- Uso compartido de datos activado, y mi política de privacidad lo menciona
- Dominio verificado
- Los cinco eventos (incluido Purchase) vistos en Test events
  :::

::: assignment note Seguimiento comprobado
Escribe: la moneda y la zona horaria de tu cuenta de anuncios, el nivel de uso compartido de datos que elegiste, si tu dominio está verificado y cuáles de los cinco eventos viste en Test events. No sigas hasta que aparezca Purchase.
:::
