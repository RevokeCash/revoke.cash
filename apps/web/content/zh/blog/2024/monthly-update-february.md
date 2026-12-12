---
title: '月度更新：2024年2月'
description: 2月，我们对签名仪表盘做了一些亟需的改进。在这项工作中，我们通过从1月延续下来的 30 Days of Web3 挑战赛得到了外部贡献者的帮助。
date: 2024-02-29
author: Rosco Kalis
---

# 月度更新：2024年2月

2月，我们对签名仪表盘做了一些亟需的改进。签名仪表盘一直让许多用户感到困惑，所以是时候改进我们的界面，让它更容易理解，并消除其中的一些困惑了。在这项工作中，我们通过从1月延续下来的 30 Days of Web3 挑战赛得到了外部贡献者的帮助。我们希望在2024年余下的时间里，继续为我们的代码仓库吸引新的贡献者。

## 签名仪表盘的改进

签名仪表盘上线已近一年，在过去这一年里，它常常让用户感到困惑。我们曾尝试通过发布关于 Permit 签名的文章，以及在仪表盘本身添加更多信息来帮助用户了解相关知识。但我们最终得出的结论是，与其讲解，不如把展示做得更好。

签名仪表盘的难点在于，这是一个复杂的话题，很难用通俗易懂的方式解释清楚。其中最大的问题是签名是在链下进行的，这意味着我们永远无法完全准确地展示哪些签名需要取消。

::img{src="/assets/images/blog/2024/monthly-update-february/signatures-dashboard.png" alt="Signatures Dashboard Improvements" width="2552" height="1530"}

遗憾的是，我们无法解决“告诉用户哪些签名需要取消”这个问题，但我们希望能让用户更清楚地看到哪些签名不需要（再次）取消。由于签名的链下特性，我们永远无法百分之百确定某人在上次取消之后是否又签署过签名，但我们可以显示签名上一次被取消的时间。这就是我们在2月为签名仪表盘添加的内容。

此外，我们也希望确保用户不会不小心多次取消同一个签名。我们注意到这种情况经常发生，因为可能存在的签名仍然留在列表中，用户不确定自己的取消操作是否成功。同样，由于这些签名的链下特性，这些可能存在的签名*必须*留在列表中。我们认为，只要用户知道自己的取消操作已经成功，这就没有问题。

通过新增的“上次取消”一列，我们希望让用户看到他们的取消操作已经成功，无需再次取消同一个签名。除此之外，对于过去24小时内已经取消过的签名，我们还会阻止再次取消。这应该有助于防止用户不小心多次取消同一个签名。

## 30 Days of Web3

1月，我们启动了 [30 Days of Web3](https://onchainsquad.com/onchainsquad.com/hackathons/30-days-of-web3/) 挑战赛。它在2月继续进行并圆满结束。这项挑战赛旨在帮助开源项目获得更多贡献者，并帮助新的贡献者上手。我们对收到的贡献非常满意，也期待看看能否在2024年余下的时间里继续为我们的代码仓库吸引新的贡献者。

作为 30 Days of Web3 挑战赛的一部分，我们在1月和2月都看到了许多大大小小的新贡献。看到这么多人参与贡献确实令人高兴，而如何妥善引导这些新贡献者，对我们来说也是一项挑战。有时我们发现，那些被我们标记为“good first issue”的问题，并不总是像我们以为的那么简单。所以有很多次，我们不得不亲自出手，帮忙解决那些比较困难的问题。

以下是外部贡献者在1月和2月作为 30 Days of Web3 挑战赛的一部分所创建的全部拉取请求：

- 为网络选择下拉菜单添加搜索功能（[#180](https://github.com/RevokeCash/revoke.cash/pull/180)）
- 为旧授权添加标识（[#177](https://github.com/RevokeCash/revoke.cash/pull/177)）
- 为签名仪表盘添加“上次取消”一列（[#187](https://github.com/RevokeCash/revoke.cash/pull/187)）
- 根据活跃授权筛选交易市场签名（[#176](https://github.com/RevokeCash/revoke.cash/pull/176)）
- 让网络选择下拉菜单保持焦点（[#192](https://github.com/RevokeCash/revoke.cash/pull/192)）
- 确保编辑授权后“上次更新”数据会随之更新（[#194](https://github.com/RevokeCash/revoke.cash/pull/194)）
- 添加 Darwinia 和 Crab 网络（[#195](https://github.com/RevokeCash/revoke.cash/pull/195)）
- 修正错别字（[#191](https://github.com/RevokeCash/revoke.cash/pull/191)）

## 新的漏洞攻击

2月，我们看到了两起重大的漏洞攻击。在 Seneca 黑客攻击中，超过600万美元的用户资金被盗。所有对 DeFi 协议 [Seneca](https://senecaprotocol.com/) 有活跃代币授权的用户都受到了这次漏洞攻击的影响。在 Concentric 黑客攻击中，DeFi 协议 Concentric 的用户被盗近200万美元。

我们为此创建了漏洞检查器，您可以通过下面的链接查看自己是否受到影响。

- [Seneca 黑客攻击](/exploits/seneca)
- [Concentric 黑客攻击](/exploits/concentric)

## 新支持的网络

虽然我们已经支持70多个不同的区块链网络，但我们一直在寻求支持更多网络。2月，我们新增了对6个网络的支持，使支持的网络总数超过了80个。

新增主网：

- [Blast](/token-approval-checker/blast)
- [ZetaChain](/token-approval-checker/zetachain)
- [Mode](/token-approval-checker/mode)
- [RARI Chain](/token-approval-checker/rari-chain)
- [Darwinia](/token-approval-checker/darwinia)
- [Crab](/token-approval-checker/crab)

新增测试网：

- [Blast Sepolia](/token-approval-checker/blast-sepolia)
- [Berachain Artio](/token-approval-checker/berachain-artio)
