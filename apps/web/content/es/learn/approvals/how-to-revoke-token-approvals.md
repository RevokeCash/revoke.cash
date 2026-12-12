---
title: Cómo Revocar Autorizaciones y Permisos de Tokens
sidebarTitle: Cómo Revocar Autorizaciones de Tokens
description: Revocar las autorizaciones de tokens es esencial para mantener una higiene adecuada de tu cartera. Aprende a revocar autorizaciones de tokens con Revoke.cash y otras herramientas.
date: 2023-05-25
---

# Cómo Revocar Autorizaciones y Permisos de Tokens

En [¿Qué son las Autorizaciones de Tokens?](/learn/approvals/what-are-token-approvals) aprendimos que las autorizaciones de tokens son una forma de que los contratos inteligentes interactúen con tus tokens. Aunque es una función útil, también puede ser peligrosa. Por eso es importante revocar las autorizaciones de tokens cuando ya no las necesites, o cuando sospeches que has firmado una autorización maliciosa en un sitio web de phishing.

## La Importancia de Revocar las Autorizaciones de Tokens

Si usas mucho (o poco) las criptomonedas, lo normal es que acabes acumulando una lista bastante larga de autorizaciones de tokens. Y si no las revocas, las autorizaciones siguen activas indefinidamente. Ya ha pasado varias veces que proyectos consolidados sufren un hackeo, y si no has revocado tus autorizaciones, puedes seguir siendo vulnerable incluso años después de tu última interacción con el proyecto.

Al mismo tiempo, el mundo cripto está plagado de estafas y phishing, y es fácil firmar por accidente una autorización maliciosa en un sitio web de phishing. A menudo, cuando esto ocurre, el estafador se lleva tus tokens poco después de que firmes la autorización, pero si la revocas a tiempo, puedes evitar que eso suceda. Incluso si no llegas a tiempo para detener al estafador, deberías revocar la autorización igualmente, ya que podría volver a usarse en el futuro.

## Revocar Autorizaciones de Tokens con Revoke.cash

Revoke.cash es la herramienta más grande y popular para revocar autorizaciones de tokens. Funciona con todas las carteras principales y admite más de :network-count redes diferentes.

Para revocar autorizaciones de tokens, puedes introducir la dirección de tu cartera (o un nombre ENS u otro alias) en la barra de búsqueda o conectar tu cartera, como se ve en (1) en la imagen de abajo. Desde ahí puedes seleccionar la red en la que quieres revocar autorizaciones (2).

Cuando termine la carga, verás una lista de todas las autorizaciones de tokens que tienes en esa red. Puedes ordenar esta lista (3), aplicar filtros (4) o buscar por la dirección del gastador autorizado (5). Si sospechas que has firmado una autorización maliciosa, se recomienda ordenar por "De Más Reciente a Más Antiguo" para ver primero las autorizaciones firmadas más recientemente.

Después de aplicar estas opciones, puedes buscar la autorización que quieres revocar y hacer clic en el botón _Revocar_ (7). Como alternativa, también puedes cambiar la autorización a un monto diferente haciendo clic en el icono del lápiz que aparece junto al monto autorizado (6). Esto puede ser útil si quieres reducir tu riesgo, pero vas a seguir necesitando la autorización en el futuro.

::img{src="/assets/images/learn/approvals/how-to-revoke-token-approvals/revoke-cash.png" alt="Revoke.cash" width="2560" height="1414"}

Si prefieres aprender con vídeos, nuestro amigo [WiiMee](https://twitter.com/Wii_Mee) ha creado un excelente videotutorial sobre cómo usar Revoke.cash. Si quieres leer más en otras fuentes, [Bankless Academy](https://app.banklessacademy.com/lessons/managing-token-allowances) también ha escrito un artículo muy bueno sobre el tema.

::youtube-video{title="How To Revoke Token Approvals on Revoke.cash by WiiMee" id="XfojTY30d8M"}

## Revocar Autorizaciones de Tokens con Etherscan

Otra herramienta popular para revocar autorizaciones de tokens es Etherscan, junto con otros exploradores como Polygonscan. Aunque no son tan fáciles de usar como Revoke.cash, siguen siendo una buena opción si ya conoces el explorador de bloques y no quieres usar otra herramienta.

Para revocar autorizaciones de tokens en Etherscan tienes que ir a la página _Token Approvals_, a la que se accede desde el menú _More_ de la barra de navegación superior. En esa página puedes introducir la dirección de tu cartera, como se ve en (1) en la imagen de abajo. Luego puedes seleccionar el tipo de token (ERC20, ERC721, ERC1155) cuyas autorizaciones quieres comprobar (2).

Tras la carga, verás una lista de todas las autorizaciones de tokens del tipo de token seleccionado. Asegúrate de activar el interruptor _Show all approvals_ (3) para ver todas tus autorizaciones. Por último, puedes buscar la autorización que quieres revocar y hacer clic en el botón _Revoke_ (4).

Si quieres revocar autorizaciones de tokens en otras redes como BNB Chain o Polygon, puedes seguir el mismo proceso, pero tienes que ir al explorador de bloques correspondiente a esa red, como BscScan o Polygonscan.

::img{src="/assets/images/learn/approvals/how-to-revoke-token-approvals/etherscan.png" alt="Etherscan" width="2560" height="1414"}

De nuevo, nuestro amigo [WiiMee](https://twitter.com/Wii_Mee) ha creado un videotutorial sobre cómo usar Etherscan para revocar autorizaciones de tokens, por si prefieres aprender con vídeos.

::youtube-video{title="How To Revoke Token Approvals on Etherscan by WiiMee" id="RJ2ufhFnK1U"}
