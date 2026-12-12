---
title: ¿Qué es Permit2?
description: Permit2 es un sistema desarrollado por el equipo de Uniswap para permitir autorizaciones sin gas con cualquier token. Esto aporta ventajas, pero también riesgos.
date: 2023-08-07
---

# ¿Qué es Permit2?

En _[¿Qué son las Firmas Permit de EIP2612?](/learn/approvals/what-are-eip2612-permit-signatures)_ vimos que las firmas Permit son una forma de conceder autorizaciones mediante firmas sin gas. Pero también mencionamos que la compatibilidad con estas firmas Permit tiene que implementarla el propio token, algo que no ocurre en la mayoría de los tokens. Permit2 es un sistema desarrollado por el equipo de Uniswap para resolver este problema.

## ¿Cómo Funciona Permit2?

Permit2 es un contrato inteligente al que los usuarios tienen que conceder una autorización ilimitada. Una vez autorizado el contrato Permit2, se puede usar para conceder subautorizaciones a otros contratos inteligentes. Esto se puede hacer mediante una función `Permit2.approve()`, que funciona de forma parecida a la función `approve()` de los tokens ERC20. Pero también se puede hacer mediante una función `Permit2.permit()`, que funciona como la función `permit()` de EIP2612.

Además de añadir compatibilidad con las firmas Permit a los tokens que no las admiten, Permit2 también añade otras funcionalidades. La más importante es que añade una fecha de caducidad a todas las autorizaciones hechas con Permit2. Así no tienes que autorizar un contrato de forma indefinida, sino que puedes hacer que la autorización caduque automáticamente.

## Ventajas de Permit2

Permit2 tiene muchas de las ventajas de las firmas Permit originales de EIP2612: menos fricción para los usuarios, porque no tienen que enviar una transacción de autorización aparte, _y_ potencialmente menos riesgo de seguridad, porque las aplicaciones no necesitan pedir autorizaciones ilimitadas cuando usan firmas Permit o Permit2.

Además, Permit2 resuelve uno de los principales inconvenientes de las firmas Permit de EIP2612: el hecho de que la mayoría de los tokens no las admiten. Permit2 resuelve este problema al permitir firmas Permit sin gas con cualquier token.

Otra ventaja de Permit2 es que también añade una fecha de caducidad a las autorizaciones. Esto reduce la fricción para los usuarios, porque no tienen que revocar manualmente todas las autorizaciones. También reduce el riesgo de seguridad, ya que quedan menos autorizaciones olvidadas que los hackers puedan aprovechar.

## Inconvenientes y Riesgos de Permit2

Aunque Permit2 tiene ventajas importantes, también hay que señalar que introduce algunos riesgos de seguridad nuevos en comparación con las autorizaciones normales o las firmas Permit de EIP2612.

::img{src="/assets/images/learn/approvals/what-is-permit2/permit-batch.png" alt="Permit2 Batch MetaMask Popup" width="1024" height="598"}

El sistema Permit2 es muy flexible y permite conceder autorizaciones para varios tokens a la vez. Debido a esta flexibilidad, a los usuarios les resulta más difícil entender qué están autorizando. Los sitios web de phishing pueden aprovecharse de esto para engañar a los usuarios y conseguir que concedan autorizaciones que no entienden.

Además de estos riesgos añadidos para los usuarios, también hay más fricción para los desarrolladores de aplicaciones. Integrar Permit2 da más trabajo que usar autorizaciones normales o incluso firmas Permit de EIP2612. Este inconveniente se ve compensado por el hecho de que Permit2 sí admite cualquier token, así que el esfuerzo puede ser más fácil de justificar que en el caso de las firmas Permit de EIP2612.

## Revocar Autorizaciones de Permit2

Al hablar de las autorizaciones de Permit2, hay que tener en cuenta dos cosas. La primera es la autorización normal que concedes al propio contrato Permit2. Esta autorización es necesaria para que el contrato Permit2 pueda conceder _autorizaciones de Permit2_ en tu nombre. Se recomienda revocar esta autorización cuando ya no la estés usando. Sobre todo teniendo en cuenta el riesgo añadido de phishing que hemos comentado antes.

La segunda son las _autorizaciones de Permit2_ propiamente dichas, que el contrato Permit2 concede en tu nombre. A menudo estas autorizaciones tienen una fecha de caducidad que no debería estar demasiado lejos en el futuro, así que puedes plantearte dejar que caduquen automáticamente. Si la caducidad está demasiado lejos en el futuro, siempre puedes revocar o actualizar la autorización manualmente con Revoke.cash.

::img{src="/assets/images/learn/approvals/what-is-permit2/permit2-approvals.png" alt="Permit2 Approvals on Revoke.cash" width="1751" height="986"}
