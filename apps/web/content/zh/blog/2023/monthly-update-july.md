---
title: '月度更新：2023年7月'
description: 7月初，我们发现了一种非常狡猾的新型诈骗，它试图坑害 Revoke.cash 的用户以及 BscScan 等其他授权管理工具的用户。我们确保了 Revoke 用户的安全，并向社区科普了这种新型诈骗。
date: 2023-07-31
author: Rosco Kalis
---

# 月度更新：2023年7月

7月初，我们发现了一种非常狡猾的新型诈骗，它试图坑害 Revoke.cash 的用户以及 BscScan 等其他授权管理工具的用户。我们花了一些时间确保 Revoke 用户的安全，并向社区科普这种新型诈骗。在确认大家都安全之后，我们去意大利度过了一个盼望已久的假期。请继续阅读，了解我们在7月都做了些什么。

## 新型诈骗：虚假授权

诈骗者总是在想方设法骗您把钱交给他们。7月，我们发现了一种新型诈骗，它试图坑害 Revoke.cash 的用户以及 BscScan 等其他授权管理工具的用户。在这种诈骗中，不法分子会创建与 USDC 或 WBNB 等热门代币相似的*垃圾代币*。

这些假代币经过特殊编程，会附带一些看起来有风险的授权。但当您尝试撤销这些授权时，交易的汽油费会非常高，因为它被设计成会铸造大量所谓的“Gas 代币”。这些 Gas 代币实质上是把交易手续费转换成代币的形式，之后可以在市场上出售获利。

::img{src="/assets/images/blog/2023/monthly-update-july/gas-fee-check.png" alt="Gas Fee Check" width="793" height="446"}

这种诈骗尤其令人担忧，因为受害者即使使用的是授权管理工具的官方网站，也仍然可能被骗。幸运的是，我们现有的垃圾代币过滤器能够检测出99%的这类假代币，但我们仍然希望确保用户100%安全。因此，我们在网站上增加了检查，确保在交易手续费高得离谱时您无法撤销授权。

据我们所知，没有任何 Revoke.cash 用户受到这种诈骗的影响。而且由于我们采取了额外的措施，我们有信心用户今后也不会受到这种诈骗的侵害。其他代币授权管理工具可能仍然容易受到这种诈骗的影响，所以在使用其他工具时请务必小心。

## Revoke.cash 团队在意大利

在确保大家都不会受到虚假授权诈骗的侵害之后，我们去意大利度过了一个盼望已久的假期。我们在撒丁岛待了两周，和加密圈的几位朋友一起租了一间 Airbnb，享受了美丽的海滩和可口的美食。

::img{src="/assets/images/blog/2023/monthly-update-july/italy.jpg" alt="Italy" width="1600" height="900"}

## 修复与改进

除了这些较大的改动之外，我们也一直在做一些较小的更新，以改善 Revoke.cash 的整体使用体验并保持网站正常运行。本月，我们扩充了地址标签，改进了常见问题页面，并对签名管理页面做了一些更新。

::img{src="/assets/images/blog/2023/monthly-update-july/exploit-indicators.jpg" alt="Exploit Indicators" width="1283" height="721"}

为了让您更容易看出自己是否受到漏洞的影响，我们还在主授权仪表盘中加入了警告标识，提醒您可能曾授权过哪些已遭攻击的合约。我们还为漏洞添加了动态的社交媒体预览图，方便您在社交媒体上分享漏洞信息。

## 新的漏洞攻击

本月发生了两起重大的智能合约漏洞攻击，已授权的资金可能面临风险。加密基金 CivFund 遭到攻击，损失近20万美元，其用户已授权的资金被洗劫一空。但这起规模较小的黑客攻击，被热门跨链桥 Multichain（前身为 AnySwap）遭遇的大得多的漏洞攻击盖过了风头。这次攻击造成了超过1亿美元的损失。虽然没有已授权的资金被盗，但 Multichain 跨链桥的管理员密钥似乎已经泄露，这意味着已授权的资金可能面临风险。您可以通过下面的链接检查自己是否受到这些漏洞攻击的影响：

- [CivFund 黑客攻击](/exploits/civfund)
- [Multichain 黑客攻击](/exploits/multichain-2023)

## 新支持的网络

虽然我们已经支持40多个不同的区块链网络，但我们一直在寻求支持更多网络。7月，我们新增了对3个网络的支持。

新增主网：

- [Base](/token-approval-checker/base)
- [Linea](/token-approval-checker/linea)
- [Dogechain](/token-approval-checker/dogechain)

新增测试网：

- [ZetaChain Testnet](/token-approval-checker/zetachain-testnet)
- Taiko Alpha
