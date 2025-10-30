import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import { formatDateTime } from '@lib/formatDate';

interface RecentActivityItem {
  id: string;
  deviceLabel: string;
  locationLabel: string;
  date: string;
}

interface RecentActivityListProps {
  items: RecentActivityItem[];
  isLoading?: boolean;
  error?: string | null;
  infoMessage?: string | null;
  onRetry?: () => void;
  onSeeAll: () => void;
  onSignOutAll?: () => void;
}

const RecentActivityList = ({
  items,
  isLoading = false,
  error = null,
  infoMessage = null,
  onRetry,
  onSeeAll,
  onSignOutAll
}: RecentActivityListProps): JSX.Element => {
  const action = (
    <div className="flex flex-wrap items-center gap-2 md:justify-end">
      <Button variant="secondary" onClick={onSeeAll} fullWidth className="sm:w-auto">
        Ver tudo
      </Button>
      {onSignOutAll ? (
        <Button
          variant="outline-danger"
          onClick={onSignOutAll}
          fullWidth
          className="sm:w-auto"
        >
          Encerrar todas
        </Button>
      ) : null}
    </div>
  );

  return (
    <InfoCard
      title="Atividade recente"
      description="Ultimos acessos a sua conta."
      action={action}
      bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
      footer={<span className="text-xs text-neutral-500">Se algo parecer estranho, encerre as sessoes.</span>}
    >
      {isLoading ? (
        Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="md:col-span-6 h-20 animate-pulse rounded-2xl bg-neutral-200/70" />
        ))
      ) : error ? (
        <div
          className="md:col-span-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3"
          role="status"
          aria-live="polite"
        >
          <span className="text-sm font-semibold text-amber-700">{error}</span>
          {onRetry ? (
            <Button variant="secondary" onClick={onRetry} fullWidth className="sm:w-auto">
              Tentar novamente
            </Button>
          ) : null}
        </div>
      ) : items.length === 0 ? (
        <div className="md:col-span-12 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 px-4 py-6 text-sm text-neutral-500">
          Mostraremos aqui os ultimos acessos.
        </div>
      ) : (
        <>
          {infoMessage ? (
            <div
              className="md:col-span-12 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-xs text-green-700"
              role="status"
              aria-live="polite"
            >
              {infoMessage}
            </div>
          ) : null}

          {items.slice(0, 6).map((item) => (
            <article
              key={item.id}
              className="md:col-span-6 flex flex-col gap-1 rounded-2xl border border-neutral-200 bg-white p-4 text-sm"
            >
              <span className="font-semibold text-neutral-900">{item.deviceLabel}</span>
              <span className="text-xs text-neutral-500">{item.locationLabel}</span>
              <span className="text-xs text-neutral-500">{formatDateTime(item.date)}</span>
            </article>
          ))}
        </>
      )}
    </InfoCard>
  );
};

export type { RecentActivityItem };
export default RecentActivityList;
