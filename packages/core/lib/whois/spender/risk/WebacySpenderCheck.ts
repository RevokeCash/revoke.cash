import { ChainId } from '@revoke.cash/core/chains/ids';
import { RequestQueue } from '@revoke.cash/core/request-queue';
import type { RiskFactor } from '@revoke.cash/core/risk';
import type { SpenderData } from '@revoke.cash/core/whois';
import ky from 'ky';
import type { Address } from 'viem';

interface WebacyTag {
  key: string;
}

interface WebacyIssue {
  tags?: WebacyTag[];
  categories?: Record<string, unknown>;
}

export interface WebacyResponse {
  issues?: WebacyIssue[];
}

const ALLOWLIST_TAGS = ['trust_list'];

// We list the malicious-address tags by name, not by severity, because many tags with a high severity do not mean
// that the spender steals funds:
// - is_blacklisted: a token contract has a blacklist function, not that the address is on one
// - sanctioned: also holds OpenSanctions, which still lists Tornado Cash and contracts with Tornado fund flows
// - usdt_banned, busd_banned, etc.: stablecoin issuer freezes, e.g. Tether froze the MetaMask swap router
// - wash_trading: market behaviour, e.g. on the LI.FI diamond
// - stealing_attack: passed through from GoPlus, which flags legitimate routers, bridges and multisenders
//   (e.g. Disperse, Relay, 0x Allowance Holder on Robinhood Chain, PancakeSwap Universal Router, PoolTogether)
// - flagged: too broad for spenders (e.g. flags cross-chain swap routers like Bridgers and Tether-frozen addresses)
const BLOCKLIST_TAGS = ['blacklist_doubt', 'phishing_activities', 'HACK', 'DPRK', 'ofac_sanctioned', 'drainer'];

const UNSAFE_TAGS = [
  'can_take_back_ownership',
  'transfer_without_approval',
  'restricted_approval',
  'centralized_risk_high',
  'centralized_risk_medium',
  'centralized_risk_low',
];

// Only map specific high-signal categories and drop all others (including fraudulent_malicious, which holds token tags
// like is_fake_token; contract_issues, poor_developer_practices and possible_drainer, which hold noisy static analysis
// tags; and informational categories like financially_lopsided and vault_*).
const BLOCKLIST_CATEGORIES = ['contract_reported'];

const UNSAFE_CATEGORIES = ['contract_brickable', 'improper_signature_validation'];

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
          .json<WebacyResponse>(),
      );

      return { riskFactors: this.parseRiskFactors(data) };
    } catch {
      return null;
    }
  }

  parseRiskFactors(data?: WebacyResponse | null): RiskFactor[] {
    return (data?.issues ?? []).flatMap((issue) => {
      const tags = issue?.tags ?? [];
      const categories = Object.keys(issue?.categories ?? {});

      const tagFactors = tags.flatMap((tag) => {
        if (tag.key === 'is_closed_source') return [{ type: 'closed_source', source: 'webacy' }];
        if (tag.key === 'is_proxy') return [{ type: 'proxy', source: 'webacy' }];
        if (UNSAFE_TAGS.includes(tag.key)) return [{ type: 'unsafe', source: 'webacy' }];
        if (BLOCKLIST_TAGS.includes(tag.key)) return [{ type: 'blocklist', source: 'webacy' }];
        if (ALLOWLIST_TAGS.includes(tag.key)) return [{ type: 'allowlist', source: 'webacy' }];
        return [];
      });

      const categoryFactors = categories.flatMap((category) => {
        if (UNSAFE_CATEGORIES.includes(category)) return [{ type: 'unsafe', source: 'webacy' }];
        if (BLOCKLIST_CATEGORIES.includes(category)) return [{ type: 'blocklist', source: 'webacy' }];
        return [];
      });

      return [...tagFactors, ...categoryFactors];
    });
  }
}
