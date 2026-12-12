---
title: '四半期アップデート：2025年第1四半期'
description: スマートウォレットを利用しているユーザー向けに、いくつかの大きな改善を行いました。スマートウォレットを使った承認の一括取り消しに新たに対応したことで、複数の承認を一度に取り消すことがこれまでになく簡単になりました。
date: 2025-03-31
author: Rosco Kalis
---

# 四半期アップデート：2025年第1四半期

2025年の第1四半期には、スマートウォレットを利用しているユーザー向けに、いくつかの大きな改善を行いました。スマートウォレットを使った承認の一括取り消しに新たに対応したことで、複数の承認を一度に取り消すことがこれまでになく簡単になり、同時にガス料金も節約できるようになりました。

また、Abstract Global Walletのユーザー向けに、必要なときにセッションキーを取り消せる機能を追加し、リスク指標を拡充しました。さらに、フィッシングやソーシャルエンジニアリングによる資金流出に対する保護を提供する唯一の暗号資産保険プロバイダーであるFairsideとの、心躍る新たな統合も実現しました。

## スマートウォレットのサポート

昨年10月、私たちは承認の*一括*取り消しのサポートをリリースしました。これは多くのユーザーから要望のあった機能で、ようやく提供できたことをうれしく思っています。ただし技術的な制約により、こうした*一括*取り消しは、依然としてキューに入れられた複数のトランザクションで実行する必要があります。一方、[Ambire](https://ambire.com/)、[Abstract Global Wallet](https://www.abs.xyz/)、[Safe](https://safe.global/)などのスマートウォレットを使用している場合は、これらの取り消しをすべて1つのトランザクションにまとめることが技術的に可能です。

一括取り消しの当初の実装はこの機能に対応していませんでしたが、このたび、スマートウォレットを使った承認の一括取り消しのサポートをリリースしたことをお知らせします。これらのスマートウォレットのいずれかを使用している場合は、すべての取り消しを1つのトランザクションにまとめて、ガス料金を節約できるようになりました。

## Abstractセッションタブ

Abstractは1月にメインネットをローンチしました。このネットワークとともに登場した大きな機能の1つが、Abstract Global Walletです。このウォレットはいくつかのアカウント抽象化機能を備えており、その1つが「セッション」という概念です。セッションを使うと、あなたに代わってトランザクションに署名する権限を他のウォレットに与えることができます。その点ではトークン承認に似ていますが、対象範囲ははるかに広くなります。

::img{src="/assets/images/blog/2025/update-q1/abstract-sessions.jpg" alt="Abstract Sessions" width="1270" height="560"}

Abstractのメインネットのローンチ直後、このセッションが一部の悪意ある攻撃者に悪用され、ユーザーの資金が盗まれました。この出来事により、セッションを取り消す手段の必要性が明らかになったため、まさにそれを行うための新しいタブをウェブサイトに追加しました。

## Fairsideカバレッジの統合

Fairsideは、現在ユーザーが資金を失う最も一般的な原因である、フィッシングやソーシャルエンジニアリングによる資金流出に対する保護を提供する、唯一の暗号資産カバレッジプロバイダーです。少額の年会費で、フィッシング、マルウェア、その他のソーシャルエンジニアリングによる損失からウォレットを補償します。

::img{src="/assets/images/blog/2025/update-q1/fairside-integration.jpg" alt="Fairside Coverage Integration" width="1200" height="600"}

私たちはこの統合に向けてFairsideと緊密に協力してきました。ようやく皆さんにお届けできることをうれしく思います。新しい**カバレッジ**タブには、各ウォレットのカバレッジ状況が表示され、カバレッジの購入や管理ができるFairsideへの直接リンクも用意されています。

## リスク指標の改善

2024年に初めてリリースしたリスクエンジンも改善しました。詐欺の可能性があるものや、その他の悪意あるトークン承認を検出するためのリスク指標を追加しました。また、以前に追加したリスク指標の一部を修正し、より一貫して確実に機能するようにしました。

## 修正、改善、リファクタリング

セキュリティーとパフォーマンスの観点から、主要な依存関係を最新のメジャーバージョンに保つことは重要です。今四半期は、Next.jsの最新の安定版である**Next.js v15**へのメジャーアップグレードを行いました。あわせて、**Viem**、**Wagmi**、**React**など、その他の依存関係も最新バージョンにアップグレードしました。

## 新たなエクスプロイト

残念ながら、今年はいくつかの新たなスマートコントラクトのエクスプロイトとともに始まりました。これらは[エクスプロイトセクション](/exploits)に追加済みです。幸い、過去数年間に見られたエクスプロイトと比べると、今回のものは比較的小規模でした。エクスプロイトの被害に遭ったこれらのプラットフォームを過去に利用したことがある場合は、エクスプロイトチェッカーで承認を確認することをお勧めします。

- [Orange Financeのハッキング](/exploits/orange)
- [Moby Tradeのハッキング](/exploits/moby-trade)

## 新たに対応したネットワーク

増え続ける100以上の対応ネットワークのリストに、多数のネットワークを追加しました。

- [Abstract](/token-approval-checker/abstract)
- [Ink](/token-approval-checker/ink)
- [Sonic](/token-approval-checker/sonic)
- [HyperEVM](/token-approval-checker/hyperevm)
- [Unichain](/token-approval-checker/unichain)
- [Berachain](/token-approval-checker/berachain)
- [Story](/token-approval-checker/story)
- [Soneium](/token-approval-checker/soneium)
- [Gravity Alpha](/token-approval-checker/gravity-alpha)
- [Telos EVM](/token-approval-checker/telos-evm)
- [Flow EVM](/token-approval-checker/flow-evm)
- [Superposition](/token-approval-checker/superposition)
- [Ronin](/token-approval-checker/ronin)
- [Shido](/token-approval-checker/shido)
- [Neo X](/token-approval-checker/neo-x)
- [Ethernity](/token-approval-checker/ethernity)
- [Monad Testnet](/token-approval-checker/monad-testnet)
- [Creator Chain Testnet](/token-approval-checker/creator-chain-testnet)
