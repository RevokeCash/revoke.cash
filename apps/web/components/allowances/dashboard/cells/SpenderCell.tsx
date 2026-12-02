import type { TokenAllowanceData } from '@revoke.cash/core/allowances';
import Loader from 'components/common/Loader';
import AddressCell from './AddressCell';

interface Props {
  allowance: TokenAllowanceData;
}

const SpenderCell = ({ allowance }: Props) => {
  const spenderData = allowance.payload.spenderData;
  const isLoading = spenderData === undefined;

  return (
    <Loader isLoading={isLoading} className="h-6">
      <AddressCell
        address={allowance.payload.spender}
        spenderData={{ name: spenderData?.name }}
        chainId={allowance.chainId}
      />
    </Loader>
  );
};

export default SpenderCell;
