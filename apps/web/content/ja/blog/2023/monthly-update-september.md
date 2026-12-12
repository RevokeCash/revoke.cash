---
title: '月次アップデート：2023年9月'
description: 9月には、かなり大きな機能をいくつかリリースしました。最も重要なのは価格情報の追加で、承認によって実際にどれだけの金額がリスクにさらされているのかをユーザーが把握できるようになりました。また、コードベースを更新し、Wagmi v1とViemを使用するようにしました。
date: 2023-09-30
author: Rosco Kalis
---

# 月次アップデート：2023年9月

9月には、かなり大きな機能をいくつかリリースしました。最も重要なのは価格情報の追加で、承認によって実際にどれだけの金額がリスクにさらされているのかをユーザーが把握できるようになりました。また、コードベースをWagmi v1とViemに移行しました。これにより、新機能を追加しやすくなり、パフォーマンスの向上も見込めます。9月の取り組みについて、詳しくは続きをお読みください。

## 価格情報とウォレットの健全性

今月最大の新リリースは、価格情報とウォレットの健全性に関する情報の追加です。この情報は承認ダッシュボードで確認でき、承認によって実際にどれだけの金額がリスクにさらされているのかをユーザーが把握できるようにします。これは、ユーザーが承認のリスクを理解し、より良い判断を下せるようにするための重要な一歩です。

::img{src="/assets/images/blog/2023/monthly-update-september/wallet-health.jpg" alt="Pricing Information & Wallet Health" width="2450" height="1200"}

暗号資産を活発に利用しているユーザーであれば、トークン承認が十数件以上あっても珍しくなく、どれを取り消すべきなのかを判断するのは難しいことがあります。今後数か月は、承認のリスクについてより多くの情報を提供し、より良い判断を下せるようお手伝いすることに注力したいと考えています。価格情報とウォレットの健全性は、その方向への最初の一歩です。

## リファクタリングとViemへの移行

Revoke.cashはかなり前から[Wagmi](https://wagmi.sh/)を使用しており、そのおかげで、サポートしているすべてのネットワークと簡単に通信できています。そのWagmiの開発チームが最近、[Viem](https://viem.sh/)ライブラリをリリースしました。これにより、Wagmiの上にアプリケーションを構築するのがさらに簡単になります。Viemが安定していることを確かめるために少し様子を見ていましたが、今月、コードベースをViemとWagmiの最新バージョンに移行することを決めました。

コードベース全体をViemとWagmiの最新バージョンに移行するのは大仕事でしたが、これにより今後は新機能を追加しやすくなり、パフォーマンスの向上も見込めます。Viemへの移行の過程で、コードの他の多くの部分もリファクタリングしました。こちらも、パフォーマンスの向上と開発者体験の改善に重点を置いたものです。

## 新手の詐欺：ネットワークの偽装

今月、ウォレットで選択されているネットワークを「偽装」することでユーザーの資金を盗もうとする、新しい詐欺の存在を知りました。詐欺師は、既存のネットワークに対して、異なる名前を付けた「ネットワークの追加」リクエストを送信します。

::img{src="/assets/images/blog/2023/monthly-update-september/add-scam-network.jpg" alt="Add a Scam Network" width="2744" height="1544"}

続いて、この新しいネットワーク向けのトランザクションリクエストをウォレットに送信します。こうすることで、ユーザーには取るに足らないトランザクションを送信しているように見せかけますが、実際には、ETHやBNBの残高すべてを詐欺師に送ってしまうおそれがあります。

::img{src="/assets/images/blog/2023/monthly-update-september/scam-transaction.jpg" alt="Scam Transaction" width="2744" height="1544"}

これは知っておくべき詐欺ですが、トランザクションを送信する前に必ずウォレットでネットワーク名を確認すれば、避けることができます。また、既存のネットワークが別の名前で追加されようとしているときにウォレット側が適切な警告を表示することも、この詐欺の防止に役立ちます。

## 新たに対応したネットワーク

すでに50近くのブロックチェーンネットワークをサポートしていますが、私たちは常にさらなる追加を目指しています。9月には、新たに12のネットワークのサポートを追加し、合計で60を超えました。

新しいメインネット：

- [Shibarium](/token-approval-checker/shibarium)
- [Shimmer](/token-approval-checker/shimmer)
- [Rollux](/token-approval-checker/rollux)
- [XDC](/token-approval-checker/xdc)
- [Bitgert](/token-approval-checker/bitgert)
- [Milkomeda C1](/token-approval-checker/milkomeda-c1)
- [Elastos](/token-approval-checker/elastos)
- [Velas](/token-approval-checker/velas)
- [KardiaChain](/token-approval-checker/kardiachain)
- [Pego](/token-approval-checker/pego)
- [WEMIX](/token-approval-checker/wemix)
- [MaxxChain](/token-approval-checker/maxxchain)

新しいテストネット：

- [Scroll Sepolia](/token-approval-checker/scroll-sepolia)

残念ながら今月は、SmartBCHとGodwokenについて、信頼できるインフラが不足しているため、サポートを終了せざるを得ませんでした。
