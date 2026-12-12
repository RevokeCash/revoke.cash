---
title: 什么是代币授权？
description: 代币授权用于授权智能合约代表您动用您的代币。了解有关代币授权的更多信息。
date: 2023-05-25
---

# 什么是代币授权？

代币授权用于授权智能合约代表您动用您的代币。这是去中心化交易所、借贷协议和其他去中心化应用程序常用的模式。例如，如果您想在去中心化交易所交易代币，就需要授权该交易所代表您兑换这些代币。

代币授权同样适用于 NFT。例如，如果您想在交易市场上出售 NFT，就需要授权该交易市场代表您转移您的 NFT。又或者，如果您想用 NFT 作为贷款的抵押品，就需要授权借贷协议代表您转移您的 NFT。

## 代币授权是如何工作的？

在大多数标准[同质化代币](/learn/basics/what-are-tokens)和 [NFT](/learn/basics/what-are-nfts) 的智能合约中，都有一个*映射*，用于记录用户授予过的所有授权、授权给了谁，以及授权了多少数量或哪些资产。每当您授予或撤销其中一项授权时，这个映射就会更新。

当某个合约试图代表您动用您的代币时，代币的智能合约会检查这个映射，查看被授权人是否有权动用这些代币。如果有，代币就会被动用。如果没有，交易就会失败。

### 同质化代币授权

对于同质化代币，智能合约包含一个 `approve()` 函数，用于授权另一个地址代表您动用您的代币。该函数接受两个参数：被授权人的地址和代币数量。撤销授权的方式是使用相同的参数再次调用 `approve()`，但将数量设置为0。

例如，如果您想授权某个去中心化交易所代表您动用1000 USDC，可以像这样调用 `approve()`：

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc20-approve.png" alt="Approve USDC" width="1152" height="714"}

### NFT 授权

对于 NFT，有两种不同类型的授权：有限授权和无限授权。有限授权用于授权智能合约转移某个特定的 NFT（具有特定的 ID）。无限授权用于授权智能合约转移某个合集内的任意 NFT。有限授权一次只能授予一个地址，正因如此，大多数 NFT 交易市场都使用无限授权。

#### 有限 NFT 授权

对于有限授权，NFT 合约包含一个 `approve()` 函数，用于授权另一个地址代表您转移某个特定的 NFT。该函数接受两个参数：被授权人的地址和 NFT 的 ID。撤销这种授权的方式是使用相同的参数再次调用 `approve()`，但将被授权人设置为 `0x000...`。这种授权在 NFT 转移时也会自动撤销。

例如，如果您想授权 OpenSea 代表您转移 ID 为4420的 Pudgy Penguin，可以像这样调用 `approve()`：

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-approve.png" alt="Approve Pudgy Penguins 4420" width="1146" height="508"}

#### 无限 NFT 授权

对于无限授权，NFT 合约包含一个 `setApprovalForAll()` 函数，用于授权另一个地址代表您转移某个合集内的任意 NFT。该函数接受两个参数：被授权人的地址和一个 true/false 值。授权时使用 `true` 参数调用 `setApprovalForAll()`，撤销时则使用 `false` 参数。

例如，如果您想授权 OpenSea 代表您转移您在某个合集内的任意 NFT，可以像这样调用 `setApprovalForAll()`：

::img{src="/assets/images/learn/approvals/what-are-token-approvals/erc721-setApprovalForAll.png" alt="Approve All Pudgy Penguins" width="1150" height="498"}

### 半同质化代币授权

半同质化代币是一种特殊类型的 NFT，可用于表示同一资产的多个副本。可想而知，这类代币与 NFT 有很多共同之处，因此它们的授权机制也十分相似。最大的区别在于，半同质化代币有 `setApprovalForAll()` 函数，但没有 `approve()` 函数。

## 代币授权的风险

代币授权是智能合约生态系统的核心组成部分。没有它们，许多 DeFi 应用程序都无法实现。但代币授权也存在风险。如果您授权某个智能合约动用您的代币，它就可以随时动用这些代币。因此，如果该智能合约遭到黑客攻击或本身就是恶意的，您的代币就可能被盗。

### 智能合约漏洞

代币授权的风险之一是，您所授权的智能合约可能遭到黑客攻击。即使是成熟的项目也可能成为黑客攻击的受害者，正如我们在2023年4月的 [SushiSwap 漏洞攻击](/exploits/sushiswap)中所看到的那样。在这些情况下，如果您曾向被攻击的智能合约授予过任何授权，黑客就可能从您的钱包中盗走代币。

为了帮助应对这一问题，我们创建了[漏洞检查器](/exploits)，其中包含一份已知智能合约漏洞的列表。您可以使用该工具检查自己是否对已被攻击的智能合约仍有活跃的授权。

### 诈骗和网络钓鱼攻击

除了正规项目遭到黑客攻击之外，加密货币领域还存在大量诈骗和网络钓鱼攻击。这些骗局经常利用授权来窃取您的资金。一些利用授权的常见钓鱼骗局包括：

1. **直接授权给骗子**：骗子诱骗您授权一个由他们控制的智能合约，从而让他们能够直接从您的钱包中取走资金。
2. **NFT 交易市场挂单**：骗子会诱骗您签署一个签名，将您的资产以0 ETH 的价格在 NFT 交易市场上挂单出售，从而让他们能够以0 ETH“买下”您的 NFT。

[Revoke 扩展](https://chrome.google.com/webstore/detail/revokecash/nmniboccheadcclilkfkonokbcoceced)或 [Pocket Universe](https://www.pocketuniverse.app/) 等扩展可以帮助您防范这类骗局，因为它们会在您即将授权某个智能合约时发出警告。将授权保持在最低限度并定期[撤销授权](/learn/approvals/how-to-revoke-token-approvals)，也有助于保护您免受这类骗局的侵害，因为这样可以限制骗子所能造成的损失，对于交易市场挂单来说尤其如此。
