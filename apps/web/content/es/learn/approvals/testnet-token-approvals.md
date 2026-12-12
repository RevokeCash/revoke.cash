---
title: ¿Son Peligrosas las Autorizaciones en Redes de Prueba?
sidebarTitle: Autorizaciones de Tokens en Redes de Prueba
description: Las autorizaciones en redes de prueba son una forma habitual de probar contratos inteligentes y aplicaciones antes de desplegarlos en la red real. Aprende cómo funcionan las autorizaciones en redes de prueba y cómo puedes protegerte.
---

# ¿Son Peligrosas las Autorizaciones en Redes de Prueba?

Si mantienes una buena higiene de tu cartera con Revoke.cash, puede que hayas visto autorizaciones de tokens en redes que no reconoces. ¿Te suenan Sepolia, Goerli o Mumbai?

Esto suele llevar a la gran pregunta: "Si apruebo una transacción en una red de prueba, ¿puede un estafador saltar a mi cartera de la red principal y robarme mis ETH de verdad?" La respuesta corta: no. Pero hay algunos matices que todo usuario de Web3 debería entender.

## ¿Qué son las Redes de Prueba?

Las redes de prueba son versiones aisladas, tipo sandbox, de blockchains como Ethereum, Polygon o Arbitrum. Los desarrolladores las usan para probar contratos inteligentes y aplicaciones antes de desplegarlos en la red real (la red principal).

Piensa en una red de prueba como en un simulador de conducción. Puedes usar el volante, los pedales e incluso estrellar el vehículo, sin ninguna consecuencia en el mundo real.

- Los tokens de las redes de prueba (como los ETH de Sepolia) son gratuitos y no tienen valor de mercado
- Los tokens de la red principal (como ETH o USDC) son activos reales con valor real

## Por Qué las Autorizaciones en Redes de Prueba se Quedan en las Redes de Prueba

Cada red blockchain está aislada criptográficamente mediante un mecanismo llamado *ID de cadena*. Cuando firmas cualquier transacción, ya sea una autorización, una transferencia o una firma Permit, tu cartera incluye automáticamente el ID de cadena en la propia firma criptográfica.

::img{src="/assets/images/learn/approvals/testnet-token-approvals/testnet-mainnet-isolation.jpg" alt="Testnet vs Mainnet" width="1500" height="750"}

Esto significa que:

- Una transacción (como una autorización) firmada para Sepolia (ID de cadena 11155111) es matemáticamente inválida en Ethereum Mainnet (ID de cadena 1)
- La blockchain rechazará cualquier intento de reproducir en la red principal una transacción de una red de prueba
- Esta protección actúa a nivel de protocolo, antes incluso de que se ejecute el código de ningún contrato inteligente

Además, cuando despliegas el mismo contrato inteligente tanto en una red de prueba como en la red principal, se convierten en dos instancias totalmente separadas, con direcciones diferentes y almacenamiento independiente. Una autorización en la versión de la red de prueba no tiene ninguna conexión con la versión de la red principal.

## ¿Necesitas Revocar las Autorizaciones en Redes de Prueba?

Dejar una autorización activa en una red de prueba no pone en riesgo tus fondos reales. Sin embargo, en Revoke.cash creemos en la higiene general de la cartera. Limpiar las autorizaciones en redes de prueba es una forma estupenda de practicar la revocación de autorizaciones sin gastar tarifas de gas reales.

::img{src="/assets/images/learn/approvals/testnet-token-approvals/testnet-approvals.jpg" alt="Testnet Approvals" width="1244" height="733"}

## En Resumen

- Las autorizaciones en redes de prueba son seguras y no afectan a tus tokens de la red principal
- Los tokens de las redes de prueba son gratuitos y no tienen valor de mercado
- Los estafadores usan airdrops falsos en redes de prueba y sitios de phishing para engañarte y que concedas autorizaciones reales en la red principal o reveles tu frase semilla
- Verifica siempre a qué red está conectada tu cartera antes de firmar cualquier transacción

## Preguntas Frecuentes

::::faq

:::faq-item{question="¿Puede una autorización en una red de prueba dar lugar a un exploit de Permit o Permit2?"}
No. Aunque las firmas Permit se firman fuera de la cadena, siguen estando vinculadas a un ID de cadena concreto. Los contratos inteligentes de la red principal rechazarán una firma destinada a una red de prueba.
:::

:::faq-item{question="¿Por qué Revoke.cash muestra las redes de prueba si no son peligrosas?"}
Admitimos más de :network-count redes, incluidas las redes de prueba, porque somos una herramienta para todo el mundo. Los desarrolladores confían en Revoke.cash durante la fase de desarrollo para verificar que sus contratos inteligentes solicitan y eliminan los permisos correctamente antes de salir a producción.
:::

:::faq-item{question="Veo ETH en mi cartera en una red de prueba, pero no los he comprado. ¿Me están hackeando?"}
No. Lo más probable es que hayas interactuado con un faucet o una dapp que distribuía tokens de prueba. Como estos tokens no tienen valor, los estafadores no tienen ningún incentivo para robarlos. Simplemente forman parte del ecosistema de pruebas.
:::

:::faq-item{question="¿Puedo enviar ETH reales por accidente a una dirección de una red de prueba?"}
En la mayoría de los casos, no. Las carteras modernas (como MetaMask o Rabby) te avisan si intentas enviar activos a una red incompatible. Revisa siempre el selector de red en la parte superior de tu cartera antes de firmar o enviar cualquier transacción.
:::

:::faq-item{question="Veo en mi cartera tokens de una red de prueba que valen miles de dólares. ¿Son reales?"}
No. Los estafadores suelen enviar tokens de redes de prueba mediante airdrops y crear fuentes de precios falsas que muestran valores inflados. Estos tokens no tienen ningún valor en el mundo real y no se pueden vender en exchanges legítimos. Es una táctica de ingeniería social para atraerte a sitios de phishing. Si un token de una red de prueba muestra un precio, ese precio es inventado. Los tokens legítimos de las redes de prueba se muestran explícitamente como carentes de valor.
:::

:::faq-item{question="¿Debería usar la misma dirección de cartera en las redes de prueba y en la red principal?"}
Aunque usar la misma dirección es técnicamente seguro, muchos desarrolladores prefieren usar carteras separadas para las redes de prueba y la red principal. Esto reduce la confusión sobre en qué red estás y dificulta que los estafadores usen tácticas de ingeniería social. Si alguien te muestra "tu dirección" con actividad en una red de prueba y afirma que afecta a tus fondos de la red principal, usar direcciones separadas hace que la estafa sea evidente.
:::

:::faq-item{question="¿Puedo conceder una autorización en la red principal por accidente si mi cartera está mal configurada?"}
Sí, si añades manualmente un endpoint RPC personalizado a tu cartera. Verifica siempre que tanto la URL de RPC como el ID de cadena coinciden con la red que quieres usar (por ejemplo, Ethereum Mainnet = ID de cadena 1). Si añades un RPC de la red principal pero por error lo configuras con el ID de cadena de una red de prueba, tu cartera puede mostrar información incorrecta. Usa solo endpoints RPC oficiales de fuentes de confianza y comprueba que el nombre de la red que aparece en tu cartera coincide con la red en la que quieres operar.
:::

::::
