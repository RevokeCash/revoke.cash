---
title: '月度更新：2023年12月'
description: 12月，Dries 以兼职软件工程师的身份加入了我们的团队。本月还发生了多起漏洞攻击，其中包括波及 Revoke.cash 的 Ledger Connect Kit 漏洞攻击。我们在社交媒体上花了不少时间进行科普，并解释事件的来龙去脉。
date: 2023-12-31
author: Rosco Kalis
---

# 月度更新：2023年12月

12月，Dries 以兼职软件工程师的身份加入了我们的团队，他将协助我们开发 Revoke.cash。Dries 是团队的老朋友，我们非常高兴他能加入。月中，加密领域因多起漏洞攻击而震动，其中包括 Ledger Connect Kit 漏洞攻击，Revoke.cash 也受到了波及。我们在社交媒体上花了大量时间解释事件的来龙去脉。

## 全新上线：Revoke.cash 博客

今年6月，我们创建了学习资源板块。创建这个板块是为了帮助大家更多地了解加密领域、钱包安全以及 Revoke.cash 所扮演的角色。自最初发布以来，学习资源板块已经有许多用户阅读，但我们一直缺少一个分享新闻和最新动态的地方。

::img{src="/assets/images/blog/2023/monthly-update-december/blog.jpg" alt="The Revoke.cash Blog" width="1600" height="720"}

这就是我们创建这个博客的原因。我们会在这个博客上分享 Revoke.cash 的最新动态，也会分享我们对加密领域和钱包安全的看法。我们已经补发了过去一年的月度更新，今后也会继续发布。希望这能帮助感兴趣的用户及时了解我们正在做的事情。

## Revoke.cash 团队壮大

一直关注 Revoke.cash 发展历程的朋友都知道，它起初是我（Rosco）在2019年做的个人业余项目，到2022年变成了我的全职工作。虽然项目已经成长了许多，但公司的大部分工作仍然由我一个人完成。这包括开发、市场营销、客户支持，以及经营一家公司所涉及的其他一切事务。

::img{src="/assets/images/about/revoke-team.png" alt="The Revoke.cash Team" width="1280" height="720"}

不过从本月起，我们在开发方面将有更多帮手。团队的老朋友 [Dries](https://twitter.com/Steen3S) 已作为兼职软件工程师加入我们。Dries 将协助我们开发 Revoke.cash，我们非常高兴他能加入。

Dries 此前曾以自由职业者的身份为 Revoke.cash 工作，Revoke.cash 漏洞检查器就是他开发的。此后，许多人都用这款工具来检查自己的钱包是否受到漏洞和黑客攻击的影响。

## 修复与改进

年底总是多修几个 bug 的好时机，我们也正是这么做的。除其他修复之外，我们解决了 Avalanche 集成中存在已久的问题、非常活跃的钱包长期存在的问题，以及某些没有正确遵循代币标准的代币所引发的问题。我们还把 DNS 迁移到了 Cloudflare，这将有助于今后的缓存和性能。

## Ledger Connect Kit 黑客攻击

12月14日，不法分子入侵了一个用于连接 Ledger 钱包的热门库。许多应用都在使用这个库，其中包括 SushiSwap 和 Revoke.cash。一得知这次漏洞攻击，我们就将网站下线，并成功从网站中移除了受影响的库。

大多数受影响的网站都迅速采取行动，移除了受影响的库。Ledger 也很快做出回应，发布了修复该漏洞的新版本。尽管如此，加密用户仍在这次漏洞攻击中损失了约60万美元。我们已经[在博客上发布了一份完整的声明](/blog/2023/ledger-connect-kit-hack-retrospective)，详细说明了事件的经过，以及可以从中吸取哪些教训。

## 新的漏洞攻击

12月的疯狂还没有结束。Ledger Connect Kit 黑客攻击发生仅两天后，又发生了两起规模更大的漏洞攻击。16日，热门 NFT 交易市场 NFT Trader 的用户损失了价值近300万美元的 NFT，其中大部分是无聊猿。17日，NFT 碎片化协议 Flooring 的用户损失了价值近200万美元的 NFT。我们为这些漏洞攻击创建了漏洞检查器，您可以通过下面的链接查看自己是否受到影响。

- [Ledger Connect Kit 黑客攻击](/exploits/ledger-connect-kit)
- [NFT Trader 黑客攻击](/exploits/nfttrader)
- [Flooring Protocol 黑客攻击](/exploits/flooring)
