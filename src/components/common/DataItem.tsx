import classNames from 'classnames';
import type { ReactNode } from 'react';

interface DataItemProps {
  label: string;
  value: ReactNode;
  helperText?: string;
  className?: string;
}

const DataItem = ({ label, value, helperText, className }: DataItemProps): JSX.Element => {
  return (
    <div
      className={classNames(
        'flex flex-col gap-1 rounded-2xl bg-neutral-100/60 p-4',
        className
      )}
    >
      <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">{label}</span>
      <div className="text-base font-semibold text-neutral-900">{value}</div>
      {helperText ? <span className="text-xs text-neutral-400">{helperText}</span> : null}
    </div>
  );
};

export default DataItem;
