---
title: '四半期アップデート：2026年第3四半期'
description: 2026年の第3四半期には、Revoke PremiumとUltimateをローンチしました。ローンチ後は、承認済み転送の検出を追加し、リスク額にNFTを含め、自動取り消しの対応ネットワークを拡大し、コールドストレージSBTを誰でも受け取れるようにしました。
date: 2026-09-30
author: Rosco Kalis
---

# 四半期アップデート：2026年第3四半期

2026年の第3四半期には、Revoke PremiumとUltimateをローンチしました。ローンチ後は、承認済み転送の検出を追加し、リスク額にNFTを含め、自動取り消しの対応ネットワークを拡大し、コールドストレージSBTを誰でも受け取れるようにしました。

## Revoke PremiumとUltimateが利用可能に

7月16日、私たちは**Revoke Premium**と**Revoke Ultimate**をローンチしました。2019年にRevoke.cashを公開して以来、最大の新機能です。ローンチ前に無料で使えていた機能は、今もすべて無料です。

Revoke Premiumでは、最大10個のウォレットに対応したマルチチェーンダッシュボードを利用できます。対応しているすべてのネットワークのトークン承認、承認履歴、エクスプロイトの影響を1か所で表示・管理でき、一括取り消し手数料を支払うことなく、何度でも一括取り消しを行えます。

Revoke Ultimateには、プレミアムのすべての機能に加えて、**自動取り消し**が含まれています。一度ルールを設定すれば、Revoke.cashが24時間体制で、エクスプロイトされた、またはリスクのあるコントラクトへの承認を自動的に取り消し、古い承認もあなたに代わって整理します。

詳細については[発表記事の全文](/blog/2026/introducing-revoke-premium-and-ultimate)を、自動取り消しの仕組みを正確に知りたい方は[技術解説](/blog/2026/how-auto-revoking-works-under-the-hood)をお読みください。

## 自動取り消しの改善

ローンチ後も、自動取り消しの改善を続けてきました。

- 自動取り消しの対応ネットワークは、ローンチ時の10から14に増えました。
- 自動取り消しは、MetaMaskに加えてWalletChanでも利用できるようになりました。
- 多数の承認を同時に取り消す必要がある場合、自動取り消しは、リスク額と支出者のリスクに基づいて、最も重要なものから先に処理するようになりました。
- 自動取り消しのアクティビティログをフィルタリングできるようになり、特定の取り消しを見つけやすくなりました。

対応ウォレットとネットワークの全リストは、[自動取り消しの仕組み](/premium/automated-revoking)のページでご確認いただけます。

## 承認済み転送の検出

承認は、コントラクトにあなたのトークンを移動する権限を与えます。**承認済み転送の検出**により、プレミアムとUltimateの会員は、コントラクトが承認を使ってトークンを移動したすべての転送と、それを実行したコントラクトを正確に確認できます。

::img{src="/assets/images/blog/2026/update-q3/approved-transfers.jpg" alt="Approved Transfer Detection" width="2400" height="1260"}

これは、ハッキングや詐欺の後に、トークンがどのようにウォレットから出ていったのかを知りたいときに特に役立ちます。承認済み転送は承認履歴に表示され、ほとんどの対応ネットワークで利用できます。

## リスク額にNFTを追加

これまで、承認ダッシュボードの*リスク額*はトークンだけを対象としていました。今四半期は、ここにNFTを追加しました。ダッシュボードには、承認済みの各コレクションについて保有しているNFTの数が表示されるようになり、CoinGeckoのフロア価格を使ってNFTもリスク額に含まれます。この機能は、CoinGeckoにNFTデータがある15のネットワークで動作し、誰でも無料で利用できます。

## コールドストレージSBTが誰でも受け取り可能に

昨年、Pudgy Penguinsとともに[コールドストレージSBT](/blog/2025/pudgy-penguins-revoke-cold-storage-sbt)を公開した当時、受け取るにはPudgy PenguinまたはLil Pudgyを保有している必要がありました。9月に、これを誰でも受け取れるようにしました。

Ethereum上に有効なトークン承認がなく、Ethereum上で少なくとも1件のトランザクションを送信しているか、ETHの残高を保有していれば、そのウォレットは対象となります。[受け取りページ](/cold-storage-sbt)にアクセスして、ウォレットを確認し、クイズに合格して、SBTをミントしましょう。

## あらゆる面での改善

大きな機能のほかにも、サイト全体にわたって、さまざまな小規模のアップデートと修正をリリースしました。

- 取り消しの際に、Revoke.cashがウォレットを正しいネットワークへ自動的に切り替えるようになり、個別の「ネットワークを切り替える」ステップが不要に
- キューに入った取り消しを1件ずつ送信することで一括取り消しの信頼性を高め、MetaMask + Ledger、TokenPocket、いくつかのモバイルウォレットでの一括取り消しの問題を修正
- スパムトークンの検出を改善し、承認に表示される偽トークンを削減
- 検索バーでWei Name Service（.wei）とGwei Name Service（.gwei）の名前に対応
- 対応ウォレットのリストにGlyphを追加
- 非標準のNFT承認に関するFAQ項目を追加（[kocaemre](https://github.com/kocaemre)さんによるコントリビューション）
- UIのさまざまな細かい修正と依存関係のアップグレード

## 新たなエクスプロイト

今四半期は、いくつかの新たなエクスプロイトが発生しました。それぞれを、影響を受けたプラットフォームに関連する承認を確認するツールとともに、[エクスプロイトセクション](/exploits)に追加しました。

- [BarnBridgeのガバナンス攻撃](/exploits/barnbridge)
- [Lien Financeのハッキング](/exploits/lien-finance)
- [Magic Eden / Limit Breakのハッキング](/exploits/magic-eden)

この3件のエクスプロイトはいずれも、古い承認を標的にしたものでした。BarnBridgeは2023年に閉鎖され、Lien Financeは何年も前から放棄されており、Magic Edenは2024年にLimit BreakのPayment Processorの使用をやめていました。いずれのケースでも、ユーザーが何年も前に与えた承認が有効なまま残っており、攻撃者はそれを使って資金を奪いました。

最も規模が大きかったのは、Magic Eden / Limit Breakのハッキングです。攻撃者はPayment Processorの欠陥を悪用し、このコントラクトへの承認を残していたすべてのユーザーから、NFTを奪い、WETHなどの承認済みトークンを抜き取りました。攻撃の前にこれらの承認を取り消していたウォレットは、資産を守ることができました。その数は1,600を超え、70体のBored Apeと220 WETHを含む、約390万ドル相当のNFTとトークンを保有していました。

::img{src="/assets/images/blog/2026/update-q3/magic-eden-hack.jpg" alt="Magic Eden Hack: $3.9M Saved by Revoking" width="2400" height="1350"}

また、データベース内のすべてのエクスプロイトを見直して検証し、抜けていた過去のエクスプロイトをいくつか追加しました。[Liquid Crypto](/exploits/liquid-crypto)、[Rico](/exploits/rico)、[WINR](/exploits/winr)、そして[以前のBasketDAOのエクスプロイト](/exploits/basketdao-2021)です。各エクスプロイトのページには、何が起きたのか、そして何をすべきかについての、より詳しい説明も掲載されるようになりました。

これらのプロジェクトのいずれかを利用したことがある場合は、承認を見直すことをお勧めします。

## ネットワークの変更

今四半期は、いくつかの新しいネットワークを追加しました。

- [Arc](/token-approval-checker/arc)
- [Data Network](/token-approval-checker/data-network)
- [Doma](/token-approval-checker/doma)
- [Mythos](/token-approval-checker/mythos)
- [Animechain](/token-approval-checker/animechain)

また、30のネットワークと、いくつかのテストネットのサポートを終了しました。これらのネットワークの中には、閉鎖されたものや閉鎖を発表したもの、稼働するインフラや信頼できるデータソースがなくなったもの、Revoke.cashでほとんど利用されていなかったものがあります。ネットワークを適切にサポートするには、その承認履歴全体をインデックスし、データソースを稼働させ続ける必要があります。私たちは、多くのネットワークを不十分にサポートするよりも、少ないネットワークをしっかりサポートしたいと考えています。

サポートを終了したネットワークは、BitTorrent Chain、Bitgert、CoinEx Smart Chain、Cronos、Darwinia、Degen Chain、Dogechain、EDU Chain、Elastos、Exosama、Gravity Alpha、Harmony、HashKey Chain、Lisk、Moonbeam、Moonriver、Nahmii、Neo X、Neon EVM、OctaSpace、Oasis Emerald、Oasis Sapphire、RARI Chain、Shimmer EVM、Story、Superposition、Syscoin、Velas、ZERO、Zircuitです。

Revoke.cashは現在も80以上のネットワークをサポートしており、実際の利用があり、信頼できるデータソースを備えたネットワークについては、今後も追加を続けていきます。
