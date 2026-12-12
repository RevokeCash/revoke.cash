---
title: 'Verano de la Seguridad: Revoca Gratis, Cada Semana'
description: En Revoke.cash siempre hemos animado a los usuarios a convertir la revocación de autorizaciones de tokens en un hábito. Por eso nos hemos asociado con Candide para patrocinar las tarifas de gas de una revocación por lotes a la semana por usuario.
date: 2025-06-03
author: Rosco Kalis
---

# Verano de la Seguridad: Revoca Gratis, Cada Semana

En Revoke.cash siempre hemos animado a los usuarios a convertir la revocación de autorizaciones de tokens en un hábito. Es una de las cosas más sencillas y eficaces que puedes hacer para reducir el riesgo de estafas y hackeos.

Pero seamos sinceros: a nadie le gusta pagar tarifas de gas. Incluso una tarifa pequeña puede parecer un obstáculo cuando lo único que quieres es estar protegido. Por eso, este verano te ponemos más fácil que nunca limpiar tu cartera.

Nos hemos integrado con [Candide](https://candide.dev/) para patrocinar tus tarifas de gas en **una revocación por lotes gratuita a la semana**. Esto significa que cada semana puedes revocar algunas autorizaciones de tokens sin gastar ni un centavo en gas.

## Por Qué Importa Revocar

Con el tiempo, concedemos autorizaciones de tokens a decenas (a veces cientos) de contratos inteligentes. Estas autorizaciones siguen ahí mucho después de que dejemos de usar un proyecto, esperando en silencio con acceso a nuestros tokens. Si alguno de esos contratos se ve comprometido algún día, tus activos podrían estar en riesgo.

Revocar autorizaciones con regularidad es el equivalente cripto a cerrar la puerta con llave. Y ahora, gracias a nuestro patrocinio del gas, ya no hay excusa para no hacerlo.

## ¿Quién Puede Usarlo?

Para aprovechar el patrocinio de revocaciones gratuitas, necesitas una cartera compatible con los Paymasters de EIP-4337, como [Ambire](https://ambire.com/) o [Coinbase Smart Wallet](https://www.coinbase.com/wallet/smart-wallet) (no la Coinbase Wallet "normal"). También tienes que usar una de las siguientes redes:

- Optimism
- Base
- Arbitrum
- BNB Chain
- Polygon
- Gnosis Chain
- Celo

Si usas una cartera compatible y estás en una de estas cadenas, ya lo tienes todo listo.

## ¿Cómo Funciona?

Nos hemos integrado con el servicio **InstaGas de Candide**, una API de Paymaster diseñada para patrocinar las tarifas de gas de las operaciones de usuario en carteras EIP-4337.

![Instagas](/assets/images/blog/2025/summer-of-security/instagas.png)

Esto es lo que ocurre entre bastidores:

1. Cuando envías una revocación por lotes en cualquiera de las redes compatibles, enviamos a la cartera la llamada información de paymaster junto con la solicitud de transacción.
2. Si la cartera es compatible con EIP-4337, se comunica con el paymaster (impulsado por Candide InstaGas) para cubrir la tarifa de gas de la transacción.
3. Si la transacción cumple los requisitos, se envía a la red de tal manera que *nosotros* pagamos las tarifas de gas mientras tú revocas.


Hemos configurado y financiado una política de gas que solo permite una única revocación por lotes a la semana por usuario. Si ya has usado la revocación por lotes gratuita, simplemente no cubrimos la tarifa de gas de la transacción y se te cobrará la tarifa de gas habitual. Todo esto ocurre de forma fluida, sin ninguna configuración complicada por tu parte. Solo tienes que hacer clic en *revocar* y dejar que nosotros nos encarguemos del resto.

## Pruébalo Ahora

¿Listo para limpiar tu cartera gratis? Conéctate con una cartera compatible y disfruta de tu revocación semanal gratuita durante todo el verano.
