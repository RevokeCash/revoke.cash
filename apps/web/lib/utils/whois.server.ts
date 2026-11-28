import 'server-only';
import { getAddressAndDomainName } from '@revoke.cash/core/whois';
import { cache } from 'react';

// Wrapped in cache() so the address layout and generateMetadata share one name lookup per request
export const getCachedAddressAndDomainName = cache(getAddressAndDomainName);
