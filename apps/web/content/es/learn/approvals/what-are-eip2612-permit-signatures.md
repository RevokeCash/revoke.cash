---
title: ¿Qué son las Firmas Permit de EIP2612?
sidebarTitle: ¿Qué son las Firmas Permit?
description: Las firmas Permit son una forma de conceder autorizaciones mediante firmas sin gas. Esto tiene algunas ventajas importantes, pero también algunos inconvenientes.
date: 2023-08-09
---

# ¿Qué son las Firmas Permit de EIP2612?

Como vimos en _[¿Qué son las Autorizaciones de Tokens?](/learn/approvals/what-are-token-approvals)_, puedes conceder autorizaciones de tokens usando la función `approve()` del contrato inteligente de un token. Esto tiene que hacerse con una transacción en la cadena, lo que implica pagar una tarifa de gas cada vez que se concede una autorización.

Debido a las tarifas de gas, muchas aplicaciones han optado por pedir autorizaciones ilimitadas, de modo que solo tienes que pagar la tarifa de gas de la autorización una vez. Esto puede ser un riesgo de seguridad, ya que la aplicación conserva este acceso ilimitado de forma indefinida. Lo ideal sería conceder solo una autorización limitada que cubra la cantidad concreta de tokens necesaria para una transacción determinada. Pero entonces tendrías que pagar la tarifa de gas de cada autorización.

[EIP2612](https://eips.ethereum.org/EIPS/eip-2612) intenta resolver este problema permitiéndote firmar un mensaje de autorización fuera de la cadena. Así no necesitas enviar una transacción en la cadena para conceder una autorización, y puedes conceder una autorización limitada sin pagar una tarifa de gas.

## ¿Cómo Funcionan las Firmas Permit?

EIP2612 es una extensión del estándar de tokens ERC20, lo que significa que los tokens ERC20 pueden optar por implementar esta funcionalidad adicional, aunque la mayoría de los tokens no la admiten. Las firmas Permit se basan en el estándar [EIP712](https://eips.ethereum.org/EIPS/eip-712), que define una forma estandarizada de firmar datos estructurados. Los datos que tienes que firmar en una firma Permit contienen la misma información que al conceder autorizaciones en la cadena: la dirección del gastador autorizado y la cantidad de tokens.

::img{src="/assets/images/learn/approvals/what-are-eip2612-permit-signatures/permit.png" alt="Permit Approve USDC on Etherscan" width="1560" height="1449"}

Después, estos datos y la firma correspondiente se pueden pasar a la función `permit()` del token, que comprueba la firma y "activa" la autorización en la cadena, tras lo cual es igual que una autorización normal en la cadena. Aunque este tipo de firma tiene que "activarse" en la cadena, la activación se puede combinar con la transacción para la que necesitas la autorización, así que no tienes que enviar una transacción de autorización aparte.

## Ventajas de las Firmas Permit

Como se ha mencionado antes, el principal problema que resuelven las firmas Permit es que puedes conceder autorizaciones sin tener que enviar una transacción de autorización aparte. Esto ofrece dos ventajas importantes:

- Menos fricción para los usuarios, ya que no tienen que pagar una tarifa de gas ni esperar a que se mine una transacción.
- Menos riesgo de seguridad, ya que resulta viable conceder autorizaciones limitadas que solo cubran la cantidad de tokens necesaria para transacciones concretas.

## Inconvenientes de las Firmas Permit

Aunque las firmas Permit ofrecen algunas ventajas importantes, también tienen algunos inconvenientes. Uno de ellos es que la mayoría de los tokens no las admiten, así que no puedes contar con que estén disponibles. Como su adopción en los tokens ERC20 es limitada, muchas aplicaciones de contratos inteligentes tampoco las admiten. Para que los contratos inteligentes admitan las firmas Permit, tienen que implementar esta compatibilidad de forma específica, lo que añade fricción adicional para los desarrolladores.

::img{src="/assets/images/learn/approvals/what-are-eip2612-permit-signatures/permit-request.png" alt="Permit Approve USDC MetaMask Popup" width="1110" height="580"}

Como las firmas Permit son firmas fuera de la cadena, los estafadores también las usan a menudo para engañar a los usuarios y conseguir que concedan autorizaciones. Muchas carteras, como MetaMask, ya muestran una advertencia cuando firmas una autorización en la cadena, pero en el caso de las firmas Permit este tipo de advertencias no aparece. Así que puede parecer que simplemente estás iniciando sesión en un sitio web, cuando en realidad estás concediendo una autorización.

## Cancelar Firmas Permit

Si sospechas que has firmado un Permit en un sitio web fraudulento, es posible que puedas _cancelar_ o _invalidar_ la firma antes de que el estafador la active. Sin embargo, esto suele ser muy difícil, ya que los estafadores intentan activar la autorización lo antes posible. Una vez activada, se puede revocar desde tu panel de autorizaciones, igual que las autorizaciones normales.

Algo importante que conviene recordar una vez más es que las firmas Permit se hacen fuera de la cadena, lo que significa que una plataforma como Revoke.cash nunca puede determinar qué firmas has realizado. Por eso, la autorización de una firma Permit solo aparece en tu panel de autorizaciones una vez que el estafador la ha activado en la cadena.
