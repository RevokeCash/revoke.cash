---
title: '月次アップデート：2024年3月'
description: 3月には、個々のトークン承認のリスクをより詳しく把握できるようにするための第一歩として、ScamSnifferと提携し、Revoke.cashのダッシュボードにアラートを表示するようにしました。また、いくつかの重要な改善とリファクタリングも実施しました。
date: 2024-03-31
author: Rosco Kalis
---

# 月次アップデート：2024年3月

3月には、個々のトークン承認のリスクをより詳しく把握できるようにするための第一歩を踏み出しました。ScamSnifferと提携し、同社のブロックリストを利用して、Revoke.cashのダッシュボードにアラートを表示するようにしました。また、Revoke.cashのパフォーマンスと安定性を高めるために、多くのリファクタリングや同様のメンテナンス作業も行いました。

## Revoke x ScamSniffer

私たちは、セキュリティーツールを通じて、ユーザーが安全でいられるよう常に努めています。その一環としてScamSnifferと提携し、同社のブロックリストを利用して、Revoke.cashのダッシュボードにアラートを表示するようにしました。あなたのトークン承認のいずれかがScamSnifferのブロックリストに載っている場合、Revoke.cashのダッシュボードに警告が表示されます。これは、詐欺の可能性があるものを見つけ出し、資金を安全に保つのに役立ちます。

::img{src="/assets/images/blog/2024/monthly-update-march/scamsniffer.jpg" alt="Revoke x ScamSniffer" width="2000" height="1000"}

これは、個々のトークン承認のリスクをより詳しく把握できるようにするための第一歩です。今後はこの機能を拡張し、それぞれのトークン承認に伴うリスクについてより多くの情報を提供することで、どの承認を取り消すべきかを十分な情報に基づいて判断できるようにしたいと考えています。

## 修正、改善、リファクタリング

今月は、多くのリファクタリングや同様のメンテナンス作業を行いました。その大半は、Revoke.cashのパフォーマンスと安定性の向上を目的としたもので、ViemとWagmiの最新バージョンへの更新、Multicall3のデプロイメントの追加、スパムトークンフィルターの改善などが含まれます。また、今後新しいネットワークを追加しやすくするために、チェーンサポートの仕組みにも変更を加えました。

## 新たなエクスプロイト

3月には、ブラックハットによる大規模なエクスプロイトが2件と、ホワイトハットによる重要な救出作戦が1件ありました。DeFiプラットフォームのDolomiteでは、2019年から存在する非推奨の古いコントラクトの1つがエクスプロイトされました。このコントラクトは何年も前から使われなくなっていましたが、ユーザーはまだこのコントラクトへの有効な承認を持っており、200万ドル近くを失いました。分散型取引所Unizenのユーザーも、200万ドル以上を失いました。そして最後に、DEXのParaSwapは自社のコントラクトに脆弱性を発見し、ユーザーに代わって、危険にさらされていた資金の大半を救出することができました。

- [Unizenのハッキング](/exploits/unizen)
- [ParaSwapのホワイトハットハッキング](/exploits/paraswap)
- [Dolomiteのハッキング](/exploits/dolomite)

## 新たに対応したネットワーク

すでに80以上のブロックチェーンネットワークをサポートしていますが、私たちは常にさらなる追加を目指しています。3月には、新たに7つのネットワークと2つのテストネットのサポートを追加し、対応ネットワークは合計で90を超えました。

新しいメインネット：

- [Degen Chain](/token-approval-checker/degen-chain)
- [Merlin](/token-approval-checker/merlin)
- [Fraxtal](/token-approval-checker/fraxtal)
- [Beam](/token-approval-checker/beam)
- [inEVM](/token-approval-checker/inevm)
- [Immutable zkEVM](/token-approval-checker/immutable-zkevm)
- [zkLink Nova](/token-approval-checker/zklink-nova)

新しいテストネット：

- [Beam Testnet](/token-approval-checker/beam-testnet)
- [Redstone Holesky](/token-approval-checker/redstone-holesky)
