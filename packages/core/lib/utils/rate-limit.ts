// IPv6 clients are counted per /64 block, because one machine often has a whole /64 to rotate through
export const getRateLimitKey = (clientIp: string): string => {
  if (!clientIp.includes(':')) return clientIp;
  if (clientIp.toLowerCase().startsWith('::ffff:')) return clientIp.slice(7);

  const firstFourGroups = expandIpv6Groups(clientIp)
    .slice(0, 4)
    .map((group) => Number.parseInt(group, 16).toString(16));

  return `${firstFourGroups.join(':')}::/64`;
};

const expandIpv6Groups = (ip: string): string[] => {
  const [head, tail] = ip.toLowerCase().split('::');
  const headGroups = head ? head.split(':') : [];
  if (tail === undefined) return headGroups;

  const tailGroups = tail ? tail.split(':') : [];
  const zeroGroups = Array<string>(8 - headGroups.length - tailGroups.length).fill('0');
  return [...headGroups, ...zeroGroups, ...tailGroups];
};
