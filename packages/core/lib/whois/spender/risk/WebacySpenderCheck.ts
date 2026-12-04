import { ChainId } from '@revoke.cash/core/chains/ids';
import { RequestQueue } from '@revoke.cash/core/request-queue';
import type { RiskFactor } from '@revoke.cash/core/risk';
import type { SpenderData } from '@revoke.cash/core/whois';
import ky from 'ky';
import type { Address } from 'viem';

interface WebacyTag {
  key: string;
}

export class WebacySpenderCheck {
  private queue: RequestQueue;

  constructor(private apiKey?: string) {
    // Webacy has requested that we limit the number of requests to 30 per second
    this.queue = new RequestQueue(`webacy:${apiKey}`, { interval: 1000, intervalCap: 30 });
  }

  async getSpenderData(address: Address, chainId: number): Promise<SpenderData | null> {
    const chainIdentifiers: Record<number, string> = {
      [ChainId.Ethereum]: 'eth',
      [ChainId.Polygon]: 'pol',
      [ChainId.Optimism]: 'opt',
      [ChainId.Arbitrum]: 'arb',
      [ChainId.Base]: 'base',
      [ChainId.BNBChain]: 'bsc',
      [ChainId.Sei]: 'sei',
      [ChainId.RobinhoodChain]: 'robinhood',
    };

    const chainIdentifier = chainIdentifiers[chainId];
    if (!chainIdentifier || !this.apiKey) return null;

    try {
      const data = await this.queue.add(() =>
        ky
          .get(`https://api.webacy.com/addresses/${address}?chain=${chainIdentifier}`, {
            headers: { 'x-api-key': this.apiKey },
          })
          .json<any>(),
      );

      const ALLOWLIST_TAGS = ['trust_list'];
      // We list the malicious-address tags by name, not by severity, because many tags with a high severity do not mean
      // that the spender steals funds:
      // - is_blacklisted: a token contract has a blacklist function, not that the address is on one
      // - sanctioned: also holds OpenSanctions, which still lists Tornado Cash and contracts with Tornado fund flows
      // - usdt_banned, busd_banned, etc.: stablecoin issuer freezes, e.g. Tether froze the MetaMask swap router
      // - wash_trading: market behaviour, e.g. on the LI.FI diamond
      const BLOCKLIST_TAGS = [
        'blacklist_doubt',
        'stealing_attack',
        'phishing_activities',
        'HACK',
        'DPRK',
        'flagged',
        'ofac_sanctioned',
      ];
      const UNSAFE_TAGS = [
        'can_take_back_ownership',
        'transfer_without_approval',
        'restricted_approval',
        'centralized_risk_high',
        'centralized_risk_medium',
        'centralized_risk_low',
      ];

      const BLOCKLIST_CATEGORIES = ['contract_reported'];
      const UNSAFE_CATEGORIES = ['contract_brickable', 'improper_signature_validation'];

      // Note: We're ignoring fraudulent_malicious since it is too broad (it also holds token tags such as is_fake_token).
      // Instead we check for specific tags
      // contract_issues, poor_developer_practices and possible_drainer hold low-severity static analysis tags (e.g.
      // unchecked_lowlevel, divide_before_multiply). Since December 2026 they show up on 75% of known legit spenders
      // and on only 35% of exploited spenders, so they do not tell us anything about the risk.
      const IGNORE_CATEGORIES = [
        'governance_issues',
        'miner_manipulable',
        'address_characteristics',
        'fraudulent_malicious',
        'contract_issues',
        'poor_developer_practices',
        'possible_drainer',
      ];

      const riskFactors: RiskFactor[] = (data?.issues ?? []).flatMap((issue: any) => {
        const tags: WebacyTag[] = issue?.tags ?? [];
        const categories = Object.keys(issue?.categories ?? {});

        const tagFactors = tags.flatMap((tag) => {
          if (tag.key === 'is_closed_source') return [{ type: 'closed_source', source: 'webacy' }];
          if (tag.key === 'is_proxy') return [{ type: 'proxy', source: 'webacy' }];
          if (UNSAFE_TAGS.includes(tag.key)) return [{ type: 'unsafe', source: 'webacy' }];
          if (BLOCKLIST_TAGS.includes(tag.key)) return [{ type: 'blocklist', source: 'webacy' }];
          if (ALLOWLIST_TAGS.includes(tag.key)) return [{ type: 'allowlist', source: 'webacy' }];
          return [];
        });

        const categoryFactors = categories.flatMap((category: string) => {
          if (IGNORE_CATEGORIES.includes(category)) return [];
          if (UNSAFE_CATEGORIES.includes(category)) return [{ type: 'unsafe', source: 'webacy' }];
          if (BLOCKLIST_CATEGORIES.includes(category)) return [{ type: 'blocklist', source: 'webacy' }];
          return [{ type: category, source: 'webacy' }];
        });

        return [...tagFactors, ...categoryFactors];
      });

      return { riskFactors };
    } catch {
      return null;
    }
  }
}
