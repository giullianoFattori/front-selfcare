import classNames from 'classnames';
import type { PropsWithChildren, ReactNode } from 'react';

interface InfoCardProps extends PropsWithChildren {
  title: string;
  description?: string;
  action?: ReactNode;
  footer?: ReactNode;
  bodyClassName?: string;
}

const baseBodyClass = 'grid gap-4 text-sm text-neutral-600 sm:grid-cols-2 sm:gap-6';

const InfoCard = ({
  title,
  description,
  action,
  footer,
  bodyClassName,
  children
}: InfoCardProps): JSX.Element => {
  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
      <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
          {description ? <p className="text-sm text-neutral-500">{description}</p> : null}
        </div>
        {action ? (
          <div className="flex flex-wrap items-center gap-2 md:justify-end">{action}</div>
        ) : null}
      </header>

      <div className={classNames(baseBodyClass, bodyClassName)}>{children}</div>

      {footer ? <footer className="border-t border-neutral-200 pt-4 text-sm">{footer}</footer> : null}
    </section>
  );
};

export type { InfoCardProps };
export default InfoCard;
