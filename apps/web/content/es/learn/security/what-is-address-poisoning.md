---
title: '¿Qué es el Envenenamiento de Direcciones?'
sidebarTitle: 'Estafa Común: Envenenamiento de Direcciones'
description: El envenenamiento de direcciones es una estafa que intenta engañarte para que envíes dinero a la dirección equivocada. Descubre cómo funciona el envenenamiento de direcciones y cómo puedes protegerte de él.
date: 2024-08-21
---

# ¿Qué es el Envenenamiento de Direcciones?

El envenenamiento de direcciones es un tipo de estafa que consiste en transferencias de tokens a direcciones que se parecen a otras con las que has interactuado en el pasado. El objetivo del envenenamiento de direcciones es engañarte para que, si no tienes cuidado, envíes tokens a la dirección equivocada. En este artículo analizamos cómo funciona el envenenamiento de direcciones y cómo puedes protegerte de él.

## Distintos Tipos de Envenenamiento de Direcciones

Hay dos tipos principales de ataques de envenenamiento de direcciones: los **tokens falsos** y las **transferencias de valor cero**. En ambos casos el objetivo es el mismo: hacer que parezca que enviaste tokens a una dirección determinada cuando en realidad no lo hiciste.

::img{src="/assets/images/learn/security/what-is-address-poisoning/transaction-history.jpg" alt="Address Poisoning Transaction History" width="1600" height="900"}

Muchas carteras y exploradores de bloques te muestran las transferencias de tokens que has enviado y recibido en el pasado. Es una función útil, y muchos usuarios la usan para copiar y pegar direcciones cuando quieren enviar tokens a alguien. Pero, si no tienes cuidado, podrías copiar y pegar por accidente la dirección equivocada debido al envenenamiento de direcciones.

### Tokens Falsos

Con el método de los _tokens falsos_, el estafador crea un contrato de token falso con el mismo nombre que un token popular, como USDC o USDT. Y como los estafadores crean sus propios contratos de tokens _falsos_, pueden programar estos tokens para que parezca que enviaste tokens a una dirección determinada, aunque no lo hayas hecho.

Luego vigilan las transferencias del token real y, cuando ven una transferencia de estos tokens, envían una transferencia de sus tokens _falsos_ desde la dirección de tu cartera a otra dirección que se parece a la original, pero que en realidad pertenece al estafador. Esto hace que parezca que enviaste tokens a una dirección determinada, aunque no lo hayas hecho.

Después, cuando revisas el historial de tu cartera o un explorador de bloques, puede que veas la transferencia del token falso y la confundas con la transferencia real que hiciste. Así, cuando copias y pegas la dirección porque quieres repetir la transferencia, podrías enviar por accidente los tokens reales a la dirección del estafador.

### Transferencias de Valor Cero

Aunque el método de los _tokens falsos_ puede ser muy peligroso, normalmente puedes detectarlo, ya que los tokens falsos no suelen tener el mismo icono de token en los exploradores de bloques o las carteras. Pero el método de las _transferencias de valor cero_ es mucho más sigiloso, porque usa el contrato del token _real_ para que parezca que enviaste tokens a una dirección determinada.

Al igual que en el método de los _tokens falsos_, el estafador vigila las transferencias de ciertos tokens, como USDT o USDC. Pero, en lugar de crear un contrato de token falso, usa la funcionalidad `transferFrom` del contrato del token _real_ para enviar un valor cero desde la dirección de _tu_ cartera a otra dirección que se parece a la original, pero que en realidad pertenece al estafador.

::img{src="/assets/images/learn/security/what-is-address-poisoning/zero-transfer.jpg" alt="Zero Value Transfer Address Poisoning" width="2336" height="1314"}

Esta variante es peligrosa porque usa el contrato del token _real_ y parece enviar esos tokens desde _tu_ dirección. La única diferencia es que la dirección del destinatario es distinta y que el valor de la transferencia es cero. Ahora quizá te estés preguntando, con razón: _¿Cómo es posible que el estafador pueda hacer estas transferencias de valor cero en mi nombre?_

::img{src="/assets/images/learn/security/what-is-address-poisoning/zero-transfer-allowances.jpg" alt="Zero Value Transfer Allowances" width="2080" height="1170"}

La respuesta es que está usando la funcionalidad `transferFrom` del token. Por lo general, esta función se usa para permitir que los contratos inteligentes transfieran tokens en nombre del usuario mediante autorizaciones de tokens. Es un patrón habitual en DeFi y puedes leer más sobre él en _[¿Qué son las Autorizaciones de Tokens?](/learn/approvals/what-are-token-approvals)_.

Aunque no le hayas dado ninguna autorización de tokens al estafador, este puede usar igualmente esta función para enviar transferencias de valor cero desde tu dirección. Esto se debe a que la función `transferFrom` solo comprueba que la cantidad de la transferencia sea menor o igual que la cantidad autorizada. Así que, si la cantidad es cero, la transferencia siempre se completará, aunque la cantidad autorizada también sea cero.

## Cómo Protegerte del Envenenamiento de Direcciones

La principal forma en que se producen estas estafas es cuando copias y pegas una dirección del historial de una cartera o de un explorador de bloques. Por eso nuestra recomendación es que nunca uses el historial de tu cartera ni un explorador de bloques como fuente de verdad para encontrar las direcciones a las que enviar tokens. Así que, si vas a depositar fondos en un exchange centralizado, copia siempre la dirección de depósito desde su sitio web. Y si vas a enviar dinero a un amigo, pídele su dirección o usa su nombre de ENS.

También recomendamos comprobar siempre dos veces la dirección a la que envías tokens, sobre todo si insistes en copiar y pegar desde el historial de tu cartera o un explorador de bloques. Se suele recomendar verificar los 4 primeros y los 4 últimos caracteres de la dirección, pero en realidad esto no es suficiente. Los estafadores pueden crear direcciones que tengan los mismos 4 primeros y 4 últimos caracteres que la dirección a la que intentas enviar tokens. Por eso recomendamos encarecidamente comprobar siempre algo más que los 4 primeros y los 4 últimos caracteres.

Mientras no uses el historial de tu cartera ni un explorador de bloques para copiar direcciones y compruebes siempre dos veces la dirección a la que envías tokens, deberías estar a salvo del envenenamiento de direcciones.
