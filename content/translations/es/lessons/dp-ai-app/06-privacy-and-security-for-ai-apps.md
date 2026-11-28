---
slug: privacy-and-security-for-ai-apps
title: "Privacidad y seguridad: claves, datos de usuarios y datos de salud"
summary: "Las apps creadas con IA han expuesto datos de usuarios cuando faltaban reglas de acceso a la base de datos. Revisa la seguridad de tu app antes de que se registre gente real, recoge los mínimos datos posibles y ten un cuidado extra con los datos de salud."
outcome: "Tu app tiene reglas de acceso a sus datos, ninguna clave secreta expuesta, un aviso de privacidad y solo los datos que necesita."
estCostText: Gratis
---

::: why
Tus compradores te confían sus correos, contraseñas y datos personales. En 2025 se registró un fallo de seguridad en apps creadas con un constructor de IA muy popular: la falta de reglas en la base de datos permitía a personas ajenas leer o cambiar datos. Eres responsable de los datos de tus usuarios, aunque el código lo haya escrito una IA.
:::

## Las cuatro comprobaciones antes de tener usuarios reales

**1. ¿Puede una persona ver los datos de otra?**
Crea dos cuentas de prueba. Inicia sesión como la persona A e intenta abrir los registros de la persona B (cambia un ID en la dirección web, si lo hay). Deberías quedar bloqueado. Pide al constructor: _"Asegúrate de que cada tabla tenga reglas de acceso para que las personas solo puedan leer y cambiar sus propios datos."_ Si tu constructor usa Supabase, esto significa Row Level Security en cada tabla.

**2. ¿Están ocultas las claves secretas?**
Pide al constructor: _"Enumera cada clave de API que usa esta app y confirma que ninguna es visible en el navegador."_ Las claves de pagos y de IA deben quedarse en el lado del servidor.

**3. ¿Está protegida la zona de administración?**
Solo tu cuenta debería poder entrar en las páginas de administración. Pruébalo sin haber iniciado sesión y como una persona normal.

**4. ¿Están limitadas las funciones de IA?**
Limita cuántas peticiones de IA puede hacer cada persona al día, para que un usuario (o un bot) no pueda disparar tu factura.

## Recoge menos

- Pregunta solo lo que necesita la tarea principal.
- Haz opcionales las preguntas sensibles.
- Deja que las personas borren su cuenta y sus datos.

## Datos de salud

El peso, las enfermedades, el embarazo y detalles parecidos son **datos de categoría especial** según el RGPD, con normas más estrictas. Si la idea de tu app los necesita:

- plantéate una versión que no los necesite (por ejemplo, planes de comidas por preferencias, no por enfermedad)
- si tienes que recogerlos, busca asesoramiento antes del lanzamiento
- nunca presentes la app como consejo médico

## Tu aviso de privacidad

Antes del lanzamiento, publica un aviso de privacidad que diga qué recoges, por qué, qué servicios lo almacenan (constructor, proveedor de pagos, proveedor de IA) y cómo pueden borrarlo las personas.

::: callout warning
Si encuentras un problema de seguridad después del lanzamiento, arréglalo de inmediato, comprueba si se expusieron datos y busca asesoramiento sobre si debes avisar a los usuarios o a las autoridades.
:::

## Hazlo, paso a paso

::: step 1. Prueba el acceso a los datos con dos cuentas

1. Crea la persona A y la persona B con correos inventados y añade unos cuantos registros a cada una.
2. Inicia sesión como A, abre uno de los registros de A y anota la dirección web; cambia el ID de la dirección por uno de B.
3. Si puedes ver los datos de B, pide al constructor: "Asegúrate de que cada tabla tenga reglas de acceso para que las personas solo puedan leer y cambiar sus propios datos." Después vuelve a probar.

**Sabrás que funcionó cuando** la persona A no pueda ver ni cambiar ningún registro de la persona B.
:::

::: step 2. Revisa las claves y la zona de administración

1. Pide al constructor: "Enumera cada clave de API que usa esta app y confirma que ninguna es visible en el navegador."
2. Abre tu app publicada sin haber iniciado sesión e intenta entrar en la dirección de tu página de administración; después inténtalo como persona normal.
3. Ambos intentos deberían quedar bloqueados; si no, arréglalo y vuelve a probar.

**Sabrás que funcionó cuando** no se vea ninguna clave secreta y solo tú puedas entrar en la administración.
:::

::: step 3. Limita el uso de la IA y recoge menos

1. Pon un límite a las funciones de IA, por ejemplo 5 sugerencias por persona y día.
2. Repasa tu lista de datos y quita, o haz opcional, todo lo que la tarea principal no necesite.
3. Añade una opción "borrar mi cuenta" en los ajustes de la cuenta y prueba que borra los datos de la persona de prueba.

**Sabrás que funcionó cuando** el uso de la IA esté limitado y una cuenta de prueba pueda borrarse por completo.
:::

::: step 4. Publica un aviso de privacidad

1. Escribe qué recoges, por qué, qué servicios lo almacenan (constructor, Stripe, proveedor de IA) y cómo borrarlo.
2. Añádelo como una página de tu app y enlázalo desde la pantalla de registro y el pie de página.
3. Si recoges algún dato de salud, busca asesoramiento antes del lanzamiento.

**Sabrás que funcionó cuando** haya un aviso de privacidad publicado y enlazado desde el registro.
:::

## Si algo sale mal

- **La persona A puede ver los datos de la persona B:** no invites a nadie hasta que esto esté arreglado y vuelto a probar.
- **Una clave se ve en el navegador:** quítala, crea una clave nueva en ese servicio y guárdala mediante los ajustes de secretos del constructor.
- **No sabes qué cambió el constructor:** pídele que explique las reglas de acceso en lenguaje sencillo.
- **Problema encontrado después del lanzamiento:** arréglalo, comprueba qué se expuso y busca asesoramiento sobre cómo avisar a los usuarios; esto no es asesoramiento legal.

::: checklist Antes de continuar

- Las personas no pueden ver los datos de las demás (probado)
- No se ve ninguna clave secreta en el navegador
- Recojo solo lo necesario y tengo un aviso de privacidad
  :::

::: assignment note Prueba de seguridad
Haz las cuatro comprobaciones con dos cuentas de prueba y escribe el resultado de cada una. Arregla todo lo que falle antes de invitar a probadores.
:::

Esta lección es información general, no asesoramiento legal.
