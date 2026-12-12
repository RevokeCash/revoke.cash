---
title: What Is Address Poisoning?
sidebarTitle: 'Common Scam: Address Poisoning'
description: Address poisoning tricks you into copying a lookalike wallet address from your transaction history. Learn how it works and how to stay safe.
date: 2024-08-21
updatedAt: 2026-12-12
translator: <Your Name Here (or remove)>
---

# What Is Address Poisoning?

Address poisoning is a type of scam that involves token transfers to addresses that look similar to ones that you've interacted with in the past. The goal of address poisoning is to trick you into sending tokens to the wrong address if you're not careful. In this article we explore how address poisoning works and how you can stay safe from it.

## Different Types of Address Poisoning

There are two main types of address poisoning attacks: **fake tokens** and **zero value transfers**. In both cases the goal is the same: to make it seem like you sent tokens to a certain address when you actually didn't.

::img{src="/assets/images/learn/security/what-is-address-poisoning/transaction-history.jpg" alt="Address Poisoning Transaction History" width="1600" height="900"}

Many wallets and block explorers will show you the token transfers that you've sent and received in the past. This is a useful feature, and many users use this feature to copy and paste addresses when they want to send tokens to someone. But if you're not careful, you might accidentally copy and paste the wrong address due to address poisoning.

### Fake Tokens

With the _fake tokens_ method, the scammer creates a fake token contract with the same name as a popular token, such as USDC or USDT. And because the scammers create their own _fake_ token contracts, they can program these tokens to make it look like you sent tokens to a certain address, even though you didn't.

Then they monitor the transfers of the real token, and when they see a transfer of these tokens, they send a transfer of their _fake_ tokens from your wallet address to a different address that looks similar to the original address, but actually belongs to the scammer. This makes it look like you sent tokens to a certain address, even though you didn't.

Then, when you check your wallet history or a block explorer, you might see the fake token transfer and confuse it for the actual token transfer that you made. So when you copy-paste the address because you want to repeat the transfer, you might accidentally send the real tokens to the scammer's address.

### Zero Value Transfers

While the _fake tokens_ method can be very dangerous, you can usually spot it since the fake tokens usually don't have the same token icon on block explorers or wallets. But the _zero value transfers_ method is much sneakier because they use the _real_ token contract to make it look like you sent tokens to a certain address.

Similar to the _fake tokens_ method, the scammer monitors the transfers of certain tokens, such as USDT or USDC. But instead of creating a fake token contract, they use the `transferFrom` functionality of the _real_ token contract to send a zero value from _your_ wallet address to a different address that looks similar to the original address, but actually belongs to the scammer.

::img{src="/assets/images/learn/security/what-is-address-poisoning/zero-transfer.jpg" alt="Zero Value Transfer Address Poisoning" width="2336" height="1314"}

This variant is dangerous because it uses the _real_ token contract and it appears to send those tokens from _your_ address. The only difference is that the recipient address is different and that the value of the transfer is zero. Now you might rightfully be asking yourself: _How is it even possible that the scammer can make these zero value transfers on my behalf?_

::img{src="/assets/images/learn/security/what-is-address-poisoning/zero-transfer-allowances.jpg" alt="Zero Value Transfer Allowances" width="2080" height="1170"}

The answer here is that they are using the token's `transferFrom` functionality. Generally, this function is used to allow smart contracts to transfer tokens on behalf of the user with token approvals. This is a common pattern in DeFi and you can read more about it in _[What Are Token Approvals?](/learn/approvals/what-are-token-approvals)_.

Even though you did not give any token approvals to the scammer, they can still use this function to send zero value transfers from your address. This is because the `transferFrom` function only checks that the transfer amount is less than or equal to the approved amount. So if the amount is zero, then the transfer will always succeed, even if the approved amount is also zero.

## Staying Safe from Address Poisoning

The main way these scams happen is when you copy and paste an address from a wallet history or a block explorer. That is why our recommendation is to never use your wallet history or block explorer as a source of truth for finding addresses to send tokens to. So if you're depositing funds into a centralised exchange, copy the deposit address from their website every time. And if you're sending money to a friend, ask them for their address or use their ENS name.

We also recommend to always double check the address that you're sending tokens to, especially if you do insist on copy-pasting from your wallet history or block explorer. It is commonly recommended to verify the first and last 4 characters of the address, but this is actually not enough. Scammers can create addresses that have the same first and last 4 characters as the address that you're trying to send tokens to. So we highly recommend to always double check more than just the first and last 4 characters.

As long as you don't use your wallet history or block explorer to copy addresses from and you always double check the address that you're sending tokens to, then you should be safe from address poisoning. If you suspect you were targeted by another type of wallet scam, see our guide on [what to do when scammed](/learn/security/what-to-do-when-scammed).

## Frequently Asked Questions

::::faq

:::faq-item{question="Does seeing a zero-value transfer mean my wallet is hacked?"}
No. Anyone on an EVM blockchain can trigger a zero-value `transferFrom` call using your address without your private key or any token approval. Seeing a zero-value transfer in your history does not mean your wallet or seed phrase is compromised.
:::

:::faq-item{question="Do I need to revoke approvals if I receive an address poisoning transfer?"}
No. Address poisoning does not rely on an active token approval, so there is nothing to revoke for the zero-value transfer itself. That said, it is still good wallet hygiene to periodically review your approvals on the [Revoke.cash Token Approval Checker](/token-approval-checker).
:::

:::faq-item{question="Can I get my crypto back if I sent funds to a poisoned address?"}
Blockchain transfers are irreversible, so once funds are sent to a scammer's lookalike address they cannot be undone. Be cautious of anyone claiming they can recover your funds for a fee, as those are [crypto recovery scams](/learn/security/crypto-recovery-scams).
:::

:::faq-item{question="How many characters of a wallet address should I verify before sending?"}
Do not rely on only the first and last 4 characters, because scammers use vanity address generators to match them. Copy the address from a trusted source (or use an address book / ENS name) and verify the middle characters as well before confirming any transfer.
:::

::::
