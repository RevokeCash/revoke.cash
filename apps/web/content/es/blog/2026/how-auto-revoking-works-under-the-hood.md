---
title: 'Cómo Funciona por Dentro la Revocación Automática'
description: Revoke Ultimate puede revocar autorizaciones en tu nombre sin custodiar nunca tus claves ni tus fondos. Este análisis técnico en profundidad explica los permisos ERC-7715 y toda la arquitectura técnica que lo hace posible.
date: 2026-07-16
author: Rosco Kalis
---

# Cómo Funciona por Dentro la Revocación Automática

Hoy hemos lanzado [Revoke Premium y Ultimate](/blog/2026/introducing-revoke-premium-and-ultimate). La función estrella de Ultimate es la revocación automática: Revoke.cash supervisa tus autorizaciones las 24 horas del día y revoca automáticamente en tu nombre las que sean peligrosas. El artículo de lanzamiento explica qué hace. Este artículo explica cómo funciona, para quienes sientan curiosidad por la parte técnica.

La pregunta de fondo es fácil de plantear y difícil de responder: ¿cómo revocas una autorización en nombre de alguien sin tener sus claves? Revocar requiere una transacción desde la dirección del propietario del token, y nosotros no podemos custodiar las claves de los usuarios. Así que necesitábamos un mecanismo con propiedades estrictas:

- Lo único que puede hacer es revocar autorizaciones. Ni transferir fondos, ni firmar mensajes, ni nada más.
- El usuario puede retirarlo en cualquier momento, onchain, sin nuestra cooperación.
- Ni siquiera un compromiso total de nuestra infraestructura debe poner en riesgo los fondos de los usuarios.
- Tiene que ser rápido, porque durante un exploit cada minuto cuenta.

La respuesta se apoya en dos estándares jóvenes de Ethereum: ERC-7710 y ERC-7715.

## ERC-7710 y ERC-7715 en Pocas Palabras

**ERC-7710** describe las delegaciones de contratos inteligentes: mensajes firmados que permiten a un delegado actuar en tu nombre, sujeto a unos caveats. Los caveats son reglas que se hacen cumplir onchain: qué contratos se pueden llamar, qué funciones, con qué argumentos y hasta cuándo. Para usar una delegación, el delegado llama a `redeemDelegations` en un contrato `DelegationManager`, que verifica la cadena de firmas y cada caveat antes de ejecutar nada, y revierte si se incumple alguna regla.

**ERC-7715** es la contraparte orientada a la cartera. Define `wallet_requestExecutionPermissions`, un método JSON-RPC que permite a una aplicación solicitar un permiso de alcance limitado. La cartera muestra al usuario exactamente lo que se le pide y, si lo aprueba, devuelve una delegación firmada. MetaMask es la primera cartera que lo admite, y por eso la revocación automática requiere MetaMask por ahora.

## El Permiso que Concedes

Cuando activas la revocación automática en una red, Revoke.cash solicita un permiso ERC-7715 del tipo `token-approval-revocation`. El nombre lo dice todo: los caveat enforcers garantizan que el permiso solo se puede usar para revocar autorizaciones de ERC-20, de NFT y de Permit2. No puede conceder una autorización nueva, mover un token ni tocar ningún otro contrato, y un caveat de marca de tiempo lo limita a 10 años.

Puedes retirar el permiso en cualquier momento: desde la interfaz de Revoke.cash, desde dentro de MetaMask o llamando tú mismo a `disableDelegation` en el DelegationManager. El ejecutor comprueba onchain si el permiso está desactivado antes de cada ejecución, así que un permiso retirado queda inservible aunque nuestra base de datos diga lo contrario.

## Una Cuenta en Frío, Dos Hot Wallets

El permiso que concedes no va al servidor que envía las transacciones. Va a una **smart account en frío**: `0xD08e8BB3D754641BBF6dd2E797b1B52703f00486`. Esa es la dirección que ves en la solicitud de MetaMask y, gracias a CREATE2, es la misma dirección en todas las redes compatibles. Su firmante es una cartera de hardware guardada en cold storage que nunca toca ningún servidor.

Los servidores que envían las transacciones usan dos **hot wallets**, una por carril de ejecución. En una ceremonia de firma sin conexión, la cuenta en frío firma una delegación a cada hot wallet, con un caveat que la restringe a exactamente una función en exactamente un contrato: `redeemDelegations` en el DelegationManager. Una hot wallet puede canjear los permisos de los usuarios y literalmente nada más.

En el momento de la ejecución, los dos saltos se encadenan en una sola transacción, y el DelegationManager verifica onchain ambas cadenas de firmas y cada caveat:

```text
hot wallet EOA
  └─ DelegationManager.redeemDelegations(cold → hot)
       └─ DelegationManager.redeemDelegations(user → cold)
            └─ token.approve(spender, 0)
```

Esta separación es lo que hace que el modelo de seguridad funcione. Los permisos de 10 años que conceden los usuarios están anclados a la cuenta en frío, cuya clave se guarda sin conexión. Las claves en caliente de los servidores son desechables: rotar una implica una nueva ceremonia de firma, sin que los usuarios tengan que volver a conceder nada.

## Cómo se Detectan las Autorizaciones Peligrosas

La revocación automática se apoya en la misma infraestructura de indexación que da vida al panel de control multicadena de Premium. Esta mantiene una visión actualizada de las autorizaciones vigentes de cada cartera, y cada vez que cambian las autorizaciones de una cartera protegida, la cartera se vuelve a evaluar según sus reglas. Una autorización puede coincidir con tres tipos de activador:

- **Exploit**: el gastador aparece en un exploit conocido.
- **Puntuación de riesgo**: el gastador está marcado como de riesgo, en el nivel de sensibilidad que has configurado o por encima.
- **Obsoleta**: la autorización es más antigua que el umbral que has configurado, 180 días por defecto.

La vía de los exploits es la que va contrarreloj. Nuestra [lista de exploits](https://github.com/RevokeCash/approval-exploit-list) es pública en GitHub, y en el momento en que añadimos un exploit nuevo, cada cartera protegida con una autorización vigente a los gastadores afectados se vuelve a escanear y a evaluar con datos onchain recientes en cuestión de minutos. Las coincidencias se convierten en acciones de revocación en cola: las provocadas por exploits pasan al principio de la cola, mientras que las demás reciben un breve retraso de seguridad.

## El Ejecutor de Dos Carriles

Enviar las transacciones es tarea de un servicio ejecutor dedicado, el único componente que tiene las claves en caliente. Es un consumidor de cola que lleva cada acción a través de una comprobación de elegibilidad, una comprobación de coste, la firma y la difusión. Lo interesante es que hay dos de cada cosa: un carril **urgente** para las revocaciones provocadas por exploits y un carril **normal** para todo lo demás, cada uno con su propia hot wallet.

Tener carteras separadas implica aislamiento de nonces: cada carril es, en cada red, una canalización de nonces consecutivos, y si una transacción se queda atascada al principio de una canalización, todo lo que viene detrás espera. Con dos carteras, un carril normal atascado nunca puede retrasar la respuesta a un exploit. El ejecutor mantiene sus canalizaciones en movimiento confirmando recibos, volviendo a difundir las transacciones que faltan y subiendo la tarifa de las que se atascan, y el carril urgente ofrece en todo momento tarifas de prioridad más altas.

## Contabilidad del Gas

Revoke.cash paga el gas de cada revocación automática, así que Ultimate incluye un presupuesto mensual de gas de 5 dólares por suscripción. Los costes se estiman antes del envío y se liquidan después del minado. Pero eso de "nosotros pagamos el gas" necesita salvaguardas. Estas son las reglas, por orden:

- **Límite de 2 dólares por acción.** Ninguna revocación puede costar más. Si supera el límite, la acción se vuelve a intentar más tarde.
- **Límite flexible de 0,20 dólares con 24 horas de paciencia.** Una acción del carril normal que supere los 0,20 dólares espera a que el gas sea más barato, pero se ejecuta de todos modos al cabo de 24 horas. Las acciones urgentes se saltan esta regla.
- **El presupuesto mensual.** Las acciones normales se detienen cuando los 5 dólares están comprometidos, salvo las revocaciones de coste ínfimo.
- **Las acciones urgentes se saltan el presupuesto mensual.** Si se produce un exploit cuando tu presupuesto está agotado, revocamos igualmente.
- **Un techo estricto del doble del presupuesto mensual.** Todo lo anterior, incluidas la excepción de las acciones urgentes y la vía de coste ínfimo, está limitado por un techo absoluto de 10 dólares por suscripción al mes.

## ¿Y Si Algo Sale Mal?

El objetivo del diseño era que ningún fallo por nuestra parte pudiera poner en peligro los fondos de los usuarios.

**Se filtra la clave de una hot wallet.** El atacante obtiene la capacidad de... revocar autorizaciones de nuestros usuarios, gastando nuestro gas. Los caveats no dejan hacer nada más con ella.

**Aun así queremos desactivarla.** Con un interruptor de emergencia, la clave en frío puede desactivar onchain todas las delegaciones a nuestras hot wallets, con lo que una clave en caliente filtrada queda inservible. Los permisos de los usuarios no se tocan, así que la protección se reanuda en cuanto se configuran nuevas hot wallets.

**Cambias de opinión.** Desactiva el permiso en la interfaz (o directamente en el contrato DelegationManager) y ya no se podrá usar onchain.

**Tu suscripción caduca.** La supervisión se detiene y las acciones pendientes quedan en espera. Tus reglas y permisos se conservan, así que todo continúa donde lo dejaste cuando te vuelves a suscribir.

Una limitación que hay que reconocer: la revocación automática es una protección de mejor esfuerzo. Un exploit tiene que identificarse antes de que pueda activar una revocación, un atacante puede actuar antes que nosotros y las cadenas pueden estar congestionadas en el peor momento posible. Acorta de forma significativa tu ventana de exposición, de "cuando por casualidad mires Twitter" a "poco después de que se identifique un exploit", pero nadie puede garantizar que se eviten las pérdidas, y deberías desconfiar de quien afirme lo contrario.

## Pruébala

La revocación automática ya está disponible hoy en Ethereum, Base, BNB Chain, Arbitrum, Optimism, Polygon, Gnosis, Linea, Monad y Unichain, con MetaMask. Llegarán más redes y carteras a medida que crezca la adopción de ERC-7715.

Como el resto de Revoke.cash, todo este código es abierto y está publicado en nuestro [monorepo en GitHub](https://github.com/RevokeCash/revoke.cash). Para una visión general pensada para el usuario, consulta [Cómo funciona la revocación automática](/premium/automated-revoking), y si ya quieres una protección del tipo configúralo y olvídate, ve a la [página de precios](/premium).
