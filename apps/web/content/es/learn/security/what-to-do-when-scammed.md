---
title: 'Te Han Estafado, ¿y Ahora Qué?'
description: Las estafas son habituales en el mundo de las criptomonedas y causan pérdidas de cientos de millones de dólares cada año. Entiende cómo se producen estas estafas y qué hacer cuando te estafan.
date: 2024-08-19
---

# Te Han Estafado, ¿y Ahora Qué?

Por desgracia, las estafas siguen siendo algo habitual en el mundo de las criptomonedas. Pueden adoptar muchas formas, desde sitios web de phishing hasta rug pulls, y causan pérdidas de cientos de millones de dólares cada año, según informó [ScamSniffer](https://scamsniffer.io/) en su [informe de 2023](https://drops.scamsniffer.io/post/scam-sniffer-2023-crypto-phishing-scams-drain-300-million-from-320000-users/).

::img{src="/assets/images/learn/security/what-to-do-when-scammed/scamsniffer-report.jpg" alt="ScamSniffer Report 2023" width="2168" height="1260"}

Una de las preguntas más habituales que vemos en nuestro Discord y en Twitter es:

> Me acaban de estafar, ¿qué puedo hacer?

Para responder lo mejor posible a esta pregunta, tenemos que entender la naturaleza de la estafa y cómo ocurrió. Este artículo te ayudará a identificar la causa raíz de tu pérdida y te indicará los pasos necesarios para evitar que vuelva a ocurrir. Hay muchas formas en las que te pueden estafar, así que el primer paso es identificar qué te robaron.

## ¿Qué te Robaron?

Para entender lo que pasó, es importante responder _por completo_ a la pregunta _"¿qué me robaron?"_. Si te robaron muchos activos distintos en varias redes o carteras, es muy probable que tu frase semilla o tus claves privadas hayan sido comprometidas. Si te robaron varios activos que estaban autorizados para un contrato inteligente concreto, podría tratarse de una estafa de _firmas de mercados_. Si solo te robaron un activo concreto, podría tratarse de una transferencia directa o de una autorización a un contrato inteligente malicioso.

Las secciones siguientes explican cada una de estas posibilidades con más detalle. Es importante entender que se trata de pautas generales y que cada caso es único. Pero la información de este artículo puede ayudarte a entender qué pasó y qué puedes hacer al respecto. Si todavía no tienes claro qué pasó, escríbenos en [Discord](https://discord.gg/3Kg6wQHwvc).

## Frase Semilla Comprometida

::img{src="/assets/images/learn/security/what-to-do-when-scammed/seed-phrase-compromise.jpg" alt="Seed Phrase Compromise" width="1200" height="675"}

Si te han robado varios tokens de tu cartera, es posible que tu frase semilla o tus claves privadas hayan sido comprometidas. Esta sospecha se refuerza si los tokens se sustrajeron en varias blockchains y/o en varias direcciones de cartera. Si el token nativo de la blockchain (p. ej., ETH, POL o BNB) es robado inmediatamente después de que lo deposites en la cartera comprometida, puedes estar seguro de que tu frase semilla ha quedado expuesta.

### ¿Cómo Ocurre Esto?

Hay varias formas en las que tu frase semilla puede verse comprometida. Una de las más habituales es a través de malware: por ejemplo, descargaste una _aplicación de videoconferencia_ o un _lanzador de juegos_ que te enviaron a través de una interacción en redes sociales. Estas aplicaciones suelen contener malware que analiza tu ordenador en busca de carteras (como MetaMask o Rabby) u otras aplicaciones relacionadas con criptomonedas y roba los datos.

Otras formas habituales en las que tu frase semilla puede verse comprometida son que te engañen para que la introduzcas en un sitio web de phishing, o que guardes una copia digital de tu frase semilla en un servicio en la nube como Google Drive o iCloud y que esa cuenta se vea comprometida.

### ¿Qué se Puede Hacer?

Una frase semilla comprometida es la forma **más destructiva** de estafa, ya que da al atacante el control total de tu cartera. Si tu frase semilla ha sido comprometida, no hay _nada_ que puedas hacer para "volver a proteger" tu cartera o recuperar el control sobre ella. Hay que abandonar las direcciones de cartera afectadas.

Aun así, hay pasos importantes que dar cuando esto ocurre. El primero es analizar tu ordenador en busca de malware para asegurarte de que el atacante no tiene acceso a ninguna otra información sensible. Si hace falta, puede ser incluso prudente restablecer por completo tu ordenador (después de hacer una copia de seguridad de los datos importantes). También es recomendable cambiar las contraseñas importantes si no sabes con exactitud cómo se comprometió tu frase semilla.

Cuando estés seguro de que tu ordenador está limpio, puedes crear una cartera nueva (preferiblemente una cartera de hardware) y transferir a ella los activos que te queden. A menudo, transferir activos a una cartera nueva puede ser difícil porque el atacante usa un sweeper bot para robar cualquier activo que llegue a tu cartera. Así que, si te quedan activos por valor de más de 1000 dólares en la cartera comprometida, se recomienda contactar con la [Flashbots Whitehat Hotline](https://docs.flashbots.net/whitehat) para pedir ayuda.

### ¿Cómo se Puede Prevenir?

La mejor forma de evitar que tu frase semilla se vea comprometida es usar una cartera de hardware, como Ledger, Trezor o Keystone. Aunque tu ordenador o tus cuentas digitales se vean comprometidos, el atacante no podrá acceder a tu cartera sin el dispositivo de hardware. Al usar una cartera de hardware, es importante no introducir nunca tu frase semilla en ningún dispositivo digital (ni siquiera como copia de seguridad), ya que eso anula la finalidad de la cartera de hardware.

## Firmas de Mercados

::img{src="/assets/images/learn/security/what-to-do-when-scammed/marketplace-signature-scams.jpg" alt="Marketplace Signatures" width="1200" height="675"}

Si te robaron de tu cartera varios tokens y NFT que estaban todos autorizados para un contrato inteligente concreto, como OpenSea, Blur o Permit2, es probable que hayas sido víctima de una estafa de _firmas de mercados_. Estas estafas suelen ser un evento "de una sola vez", lo que significa que el atacante solo puede robar tus activos una vez, a menos que hayas firmado varias solicitudes.

### ¿Cómo Ocurre Esto?

Las estafas de firmas de mercados suelen producirse cuando un usuario visita un sitio web de phishing sin darse cuenta. Entonces se le pide al usuario que haga una firma sin gas para un mercado o un servicio como OpenSea, Blur o el contrato Permit2 de Uniswap. Al firmar la solicitud de firma, el usuario da permiso a la cartera del atacante para "comprar" todos los activos ya autorizados del usuario sin ninguna contraprestación.

Aunque hemos dicho que una frase semilla comprometida es la forma más destructiva de estafa, las firmas de mercados no se quedan muy atrás. Si bien el daño suele limitarse a una sola cartera, una sola blockchain y tokens o colecciones previamente autorizados, el atacante _puede_ robar todos estos activos previamente autorizados con _una sola firma_, lo que la convierte en una estafa muy peligrosa.

Como se roban varios activos de una vez, es fácil confundir este tipo de estafa con una frase semilla comprometida. Por eso es importante consultar el explorador de bloques para ver cómo se robaron los activos. Si se usó el método de las _firmas de mercados_, no aparecerán transferencias directas, pero se verán funciones como "MatchOrders" o "BulkExecute" al mirar las transferencias de ERC721 o ERC20. Esto se puede confirmar verificando las autorizaciones en [Revoke.cash](https://revoke.cash/). Si se roban activos en varias blockchains o carteras, es más probable que tu frase semilla haya sido comprometida.

### ¿Qué se Puede Hacer?

Una vez hecha una firma de este tipo, hay una cosa que puedes hacer para _evitar_ que se active: revocar en Revoke.cash tus autorizaciones al contrato afectado, como OpenSea, Blur o Permit2. La firma solo funciona mientras estas autorizaciones están activas. Sin embargo, el margen de tiempo para hacerlo es muy pequeño y, una vez que te han robado los activos, no hay forma de recuperarlos.

Como se trata de un evento "de una sola vez", puedes seguir usando tu cartera sin necesidad de tomar ninguna otra medida. Sin embargo, es importante seguir los pasos de prevención que se indican a continuación para asegurarte de que esto no vuelva a ocurrir en el futuro.

### ¿Cómo se Puede Prevenir?

La mejor forma de limitar el impacto de las estafas de firmas de mercados es revocar las autorizaciones con regularidad, sobre todo las concedidas a contratos de mercados como OpenSea, Blur o Permit2. Todas las autorizaciones a este tipo de contratos se marcan como potencialmente arriesgadas en Revoke.cash, por lo que es importante revisarlas con regularidad y revocar las que no estés usando activamente.

::img{src="/assets/images/learn/security/what-to-do-when-scammed/phishing-risk-warning.jpg" alt="Phishing Risk Warning" width="1600" height="900"}

Además de vigilar tus autorizaciones, también es importante comprobar dos veces las URL de cualquier sitio web que visites, sobre todo al firmar transacciones o firmas sin gas. Si hay sitios web de criptomonedas que visitas con regularidad, como OpenSea o Revoke.cash, es buena idea guardarlos en marcadores para asegurarte de que siempre visitas la URL correcta.

Por último, usar extensiones de navegador de seguridad, como la [extensión de Revoke](https://chrome.google.com/webstore/detail/revokecash/nmniboccheadcclilkfkonokbcoceced) o [Pocket Universe](https://www.pocketuniverse.app/), puede ayudar a alertarte de este tipo de estafas y evitar que firmes transacciones maliciosas.

## Autorizaciones de Tokens

::img{src="/assets/images/learn/security/what-to-do-when-scammed/token-approvals.jpg" alt="Token Approvals" width="1200" height="675"}

Si solo te robaron un activo concreto de tu cartera, es probable que hayas firmado una transferencia directa o una autorización a un contrato inteligente malicioso. Esto se puede verificar comprobando en Revoke.cash si hay autorizaciones recientes a contratos inteligentes desconocidos. Aunque normalmente afecta a un solo activo, también es posible que pierdas varios activos si firmas varias transacciones consecutivas.

### ¿Cómo Ocurre Esto?

Al igual que con las firmas de mercados, este tipo de estafa ocurre exclusivamente cuando un usuario visita un sitio web de phishing. Entonces se engaña al usuario para que firme una transacción de autorización de tokens o una firma _Permit_ sin gas a favor de un contrato inteligente malicioso. Después, el atacante puede usar esta autorización para transferir los activos del usuario a su propia cartera.

Si firmas varias transacciones consecutivas, el atacante puede robar varios activos de tu cartera, lo que puede hacer que parezca una frase semilla comprometida o una estafa de firmas de mercados. Por eso siempre puedes volver a comprobarlo mirando tus autorizaciones de tokens recientes en Revoke.cash.

### ¿Qué se Puede Hacer?

Si firmaste una o varias autorizaciones de tokens a un contrato inteligente malicioso, lo primero que debes hacer es revocar estas autorizaciones en Revoke.cash. Esto impedirá que el atacante robe más activos en el futuro. Si no revocas estas autorizaciones, el atacante puede seguir robando tus activos hasta que la autorización se revoque.

Una vez que hayas revocado las autorizaciones, puedes seguir usando tu cartera con normalidad. Sin embargo, es importante seguir los pasos de prevención que se indican a continuación para asegurarte de que esto no vuelva a ocurrir en el futuro.

### ¿Cómo se Puede Prevenir?

Al igual que con las firmas de mercados, la mejor forma de prevenir las estafas de autorización de tokens es comprobar dos veces las URL de cualquier sitio web que visites, guardar en marcadores los sitios web de criptomonedas que visitas con regularidad y usar extensiones de navegador de seguridad. Siguiendo estos pasos, puedes asegurarte de que siempre visitas el sitio web correcto y no caes en una estafa de phishing.

## Transferencias Directas

::img{src="/assets/images/learn/security/what-to-do-when-scammed/direct-transfers.jpg" alt="Direct Transfers" width="1200" height="675"}

Si solo te robaron un activo concreto de tu cartera, puede tratarse de una transferencia directa o de una autorización de tokens. Si no hay autorizaciones inesperadas en Revoke.cash, lo más probable es que sea una transferencia directa del activo en cuestión. Estas transferencias suelen venir disfrazadas de funciones con nombre, como "Security Update", "Claim" o "Claim Rewards".

### ¿Cómo Ocurre Esto?

Al igual que con las firmas de mercados y las autorizaciones de tokens, las transferencias directas ocurren cuando un usuario visita un sitio web de phishing. Entonces se engaña al usuario para que firme una transferencia directa del activo en cuestión a la cartera del atacante. A menudo estas transferencias se disfrazan de funciones con nombre, como "Security Update", "Claim" o "Claim Rewards", para que el usuario no se dé cuenta de lo que está firmando.

Si firmas varias transacciones consecutivas, el atacante puede robar varios activos de tu cartera, lo que puede hacer que parezca una frase semilla comprometida o una estafa de firmas de mercados. Una forma de asegurarte es enviar una pequeña cantidad del token nativo (p. ej., ETH, POL o BNB) a la cartera comprometida. Si este token no es robado de inmediato, es probable que hayas sido víctima de una estafa de transferencia directa.

### ¿Qué se Puede Hacer?

Al igual que las firmas de mercados, este es un evento "de una sola vez", lo que significa que el atacante no tiene acceso continuo a tu cartera. Una vez robado el activo, no hay forma de recuperarlo. Sin embargo, puedes seguir usando tu cartera con normalidad, siempre que sigas los pasos de prevención que se indican a continuación para asegurarte de que esto no vuelva a ocurrir en el futuro.

### ¿Cómo se Puede Prevenir?

Al igual que con las firmas de mercados y las autorizaciones de tokens, la mejor forma de prevenir las estafas de transferencia directa es comprobar dos veces las URL de cualquier sitio web que visites, guardar en marcadores los sitios web de criptomonedas que visitas con regularidad y usar extensiones de navegador de seguridad. Siguiendo estos pasos, puedes asegurarte de que siempre visitas el sitio web correcto y no caes en una estafa de phishing.

## Combinaciones de Estafas

::img{src="/assets/images/learn/security/what-to-do-when-scammed/combinations-of-scams.jpg" alt="Combinations of Scams" width="1200" height="675"}

En este artículo hemos tratado por separado las formas más habituales de estafa, pero también es posible que los estafadores usen una combinación de estos métodos para robar tus activos. Por ejemplo, un estafador podría engañarte para que firmes una firma de mercado y luego engañarte también para que firmes una transferencia directa. Esto puede hacer que sea difícil entender qué pasó y qué puedes hacer al respecto.

Si después de leer este artículo no tienes claro qué pasó, siempre estamos dispuestos a echar un vistazo a tu caso en [Discord](https://discord.gg/3Kg6wQHwvc) para ayudarte a entender qué pasó y qué puedes hacer al respecto.

## Un Último Consejo

Cuando te estafan, no hay forma de recuperar los activos robados, y cualquiera que prometa hacerlo probablemente sea también un estafador. Por eso, la mejor forma de protegerte es evitar desde el principio que estas estafas ocurran, siguiendo los pasos de prevención descritos en este artículo.

Y aunque no hay forma de recuperar los activos robados en la blockchain, puede seguir siendo buena idea denunciar tu caso ante las autoridades locales o enviar informes a los exchanges. Así al menos queda constancia documental de tu caso y existe una posibilidad _teórica_ de que se recupere parte de tus pérdidas cuando atrapen a los estafadores.
