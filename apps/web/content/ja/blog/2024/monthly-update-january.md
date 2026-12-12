---
title: '月次アップデート：2024年1月'
description: 1月は主に、オープンソースのコントリビューターを増やすことに注力しました。GitHubリポジトリに新しい「good first issue」タグを多数追加し、オープンソースチャレンジ「30 Days of Web3」にも参加しています。
date: 2024-01-31
author: Rosco Kalis
---

# 月次アップデート：2024年1月

1月は主に、私たちのリポジトリにより多くのオープンソースコントリビューターを呼び込むことに注力しました。これは、2024年の残りの期間も続けていきたい取り組みです。新しいコントリビューターが取りかかりやすい課題を見つけられるよう、GitHubリポジトリに新しい「good first issue」タグを多数追加しました。また、オープンソースチャレンジ「30 Days of Web3」にも参加しています。参加してみたい方は、私たちの[GitHubリポジトリ](https://github.com/RevokeCash/revoke.cash)をご覧ください。

## 30 Days of Web3

1月には、[30 Days of Web3](https://onchainsquad.com/onchainsquad.com/hackathons/30-days-of-web3/)チャレンジがスタートしました。これは、オープンソースプロジェクトがより多くのコントリビューターを獲得し、新しいコントリビューターが最初の一歩を踏み出せるよう支援するためのチャレンジです。私たちもこのチャレンジに参加しており、どのような成果を上げられるか楽しみにしています。

すでに新しいコントリビューターから、素晴らしい新機能や改善を含むプルリクエストがいくつか届いています。最初にマージしたのは、ネットワーク選択のドロップダウンメニューに「検索」機能を追加するものでした（[#180](https://github.com/RevokeCash/revoke.cash/pull/180)）。これにより、選択肢となるネットワークが多いときでも、探しているネットワークを見つけやすくなります。もう1つマージしたプルリクエストは、古い承認を示すインジケーターを追加するものです（[#177](https://github.com/RevokeCash/revoke.cash/pull/177)）。そして、まだ[作業中のプルリクエスト](https://github.com/RevokeCash/revoke.cash/pulls?q=is%3Apr+is%3Aopen+sort%3Aupdated-desc)もいくつかあります。

30 Days of Web3チャレンジは2月まで続くので、来月もさらにいくつかのプルリクエストをマージできればと思っています。また、2024年の残りの期間も新しいコントリビューターを私たちのリポジトリに迎え続けたいと考えているため、新しい開発者の初めてのコントリビューションをサポートすることに取り組んでいきます。参加してみたい方は、私たちの[GitHubリポジトリ](https://github.com/RevokeCash/revoke.cash)をご覧ください。

## Optimism RetroPGFの結果

11月に、私たちはOptimism RetroPGFの助成金プログラムに参加しました。何百ものプロジェクトが応募し、100人を超える審査員（バッジホルダー）が、助成金を配分するために応募内容を審査しました。最終的に、私たちは全プロジェクトの上位50位以内に入り、15万OPトークン近くの助成金を受け取りました。

::img{src="/assets/images/blog/2024/monthly-update-january/optimism-retropgf.jpg" alt="Optimism RetroPGF Grant" width="1600" height="900"}

Optimism RetroPGFのようなプログラムは、私たちのような無料でオープンソースの公共財プロジェクトにとって、非常に大きな恵みです。このサポートに心から感謝しています。この助成金は、Revoke.cashを誰もが無料で使える状態に保ちながら、開発を続けていく助けになります。

## 修正と改善

最新のコントリビューターをガイドするほかに、ウェブサイトとバックエンドサービスにもいくつかの改善を加えました。中でも重要なアップデートの1つは、支出者ラベルとトークン情報の大部分を、より優れたキャッシュとパフォーマンスを実現できる新しいクラウドホスティングに移行したことです。これにより、ウェブサイトがより速く、より信頼性の高いものになるはずです。

## 新たなエクスプロイト

1月には、大規模なエクスプロイトが1件発生しました。Socketのハッキングです。このエクスプロイトは、クロスチェーンブリッジプロトコル[Socket](https://socket.tech)に対して有効なトークン承認を持っていたすべてのユーザーに影響しました。このプロトコルは、BungeeやRainbow Walletを含む多くのクロスチェーンブリッジの内部で使われていました。私たちはこのエクスプロイトに対応するエクスプロイトチェッカーを作成しましたので、影響を受けているかどうかを以下からご確認いただけます。

- [Socketのハッキング](/exploits/socket)

## 新たに対応したネットワーク

すでに60以上のブロックチェーンネットワークをサポートしていますが、私たちは常にさらなる追加を目指しています。1月には、新たに5つのネットワークのサポートを追加し、合計で70を超えました。

新しいメインネット：

- [ZKFair](/token-approval-checker/zkfair)
- [EOS EVM](/token-approval-checker/eos-evm)
- [Bitrock](/token-approval-checker/bitrock)
- [GoldX](/token-approval-checker/goldx)
- [Kroma](/token-approval-checker/kroma)

新しいテストネット：

- [Ethereum Holesky](/token-approval-checker/ethereum-holesky)
- [Optimism Sepolia](/token-approval-checker/optimism-sepolia)
- [Arbitrum Sepolia](/token-approval-checker/arbitrum-sepolia)
- [zkSync Sepolia](/token-approval-checker/zksync-sepolia)
- [Taiko Katla](/token-approval-checker/taiko-katla)
