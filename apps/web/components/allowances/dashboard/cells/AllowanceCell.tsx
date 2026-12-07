import { PencilIcon } from '@heroicons/react/24/outline';
import {
  getAllowanceI18nValues,
  isErc20Allowance,
  type OnUpdate,
  type TokenAllowanceData,
} from '@revoke.cash/core/allowances';
import ControlsSection from 'components/allowances/controls/ControlsSection';
import ControlsWrapper from 'components/allowances/controls/ControlsWrapper';
import Button from 'components/common/Button';
import { useRevoke } from 'lib/hooks/ethereum/useRevoke';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import Permit2ExpirationTooltip from './Permit2ExpirationTooltip';

interface Props {
  allowance: TokenAllowanceData;
  onUpdate: OnUpdate;
  timeMachineTimestamp?: number;
}

const AllowanceCell = ({ allowance, onUpdate, timeMachineTimestamp }: Props) => {
  const t = useTranslations();
  const locale = useLocale();
  const [editing, setEditing] = useState<boolean>();
  const { update } = useRevoke(allowance, onUpdate);
  const { i18nKey, amount, tokenId, symbol } = getAllowanceI18nValues(allowance);

  const classes = twMerge('flex items-center gap-2', ['ru', 'es'].includes(locale) ? 'w-44' : 'w-36');

  if (editing) {
    return (
      <div className={classes}>
        <ControlsSection allowance={allowance} update={update} reset={() => setEditing(false)} />
      </div>
    );
  }

  return (
    <div className={classes}>
      <div className="flex flex-col justify-start items-start truncate">
        <div className="w-full truncate">{t(i18nKey, { amount, tokenId, symbol } as any)}</div>
        <Permit2ExpirationTooltip allowance={allowance} timeMachineTimestamp={timeMachineTimestamp} />
      </div>
      {isErc20Allowance(allowance.payload) && timeMachineTimestamp === undefined && (
        <ControlsWrapper address={allowance.owner}>
          {(disabled) => (
            <div>
              <Button
                disabled={disabled}
                onClick={() => setEditing(!editing)}
                style="tertiary"
                size="none"
                aria-label="Edit Token Approval"
              >
                <PencilIcon className="w-3 h-3" />
              </Button>
            </div>
          )}
        </ControlsWrapper>
      )}
    </div>
  );
};

export default AllowanceCell;
