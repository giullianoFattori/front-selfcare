import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import { formatDateTime } from '@lib/formatDate';

interface SecurityStatusCardProps {
  lastLoginAt?: string;
  lastLoginDevice?: string;
  lastLoginLocation?: string;
  recoveryEmail?: string | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onEditRecovery: () => void;
  onAddRecovery: () => void;
}

const SecurityStatusCard = ({
  lastLoginAt,
  lastLoginDevice,
  lastLoginLocation,
  recoveryEmail,
  isLoading = false,
  error = null,
  onRetry,
  onEditRecovery,
  onAddRecovery
}: SecurityStatusCardProps): JSX.Element => {
  const isConfigured = Boolean(recoveryEmail);
  const statusTone: Parameters<typeof StatusBadge>[0]['tone'] = isConfigured ? 'success' : 'warning';
  const statusLabel = isConfigured ? 'Seguro' : 'Atencao';
  const statusMessage = isConfigured
    ? 'Email de recuperacao configurado.'
    : 'Adicione um e-mail para recuperar a conta com rapidez.';
  const buttonLabel = isConfigured ? 'Editar e-mail de recuperacao' : 'Definir e-mail de recuperacao';
  const handleButtonClick = isConfigured ? onEditRecovery : onAddRecovery;

  const action = isLoading
    ? undefined
    : (
        <Button
          variant="secondary"
          onClick={handleButtonClick}
          fullWidth
          className="sm:w-auto"
        >
          {buttonLabel}
        </Button>
      );

  return (
    <InfoCard
      title="Status rapido"
      description="Situacao geral da protecao da conta."
      action={action}
      bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
    >
      {isLoading ? (
        <>
          <div className="md:col-span-12 h-14 animate-pulse rounded-2xl bg-neutral-200/70" />
          <div className="md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" />
          <div className="md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" />
        </>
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
      ) : (
        <>
          <div className="md:col-span-12 flex flex-col gap-3 rounded-2xl bg-neutral-50 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <StatusBadge tone={statusTone}>{statusLabel}</StatusBadge>
              <span className="text-sm text-neutral-600">{statusMessage}</span>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Ultimo acesso
            </span>
            <span className="text-base font-semibold text-neutral-900">
              {lastLoginAt ? formatDateTime(lastLoginAt) : 'Sem informacao'}
            </span>
            <span className="text-xs text-neutral-500">
              {[lastLoginDevice, lastLoginLocation].filter(Boolean).join(' · ') || 'Dispositivo nao informado'}
            </span>
          </div>

          <div className="md:col-span-6 flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4">
            <span className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
              Recuperacao
            </span>
            <span className="text-base font-semibold text-neutral-900">
              {recoveryEmail ?? 'Nao configurado'}
            </span>
            <span className="text-xs text-neutral-500">
              Usaremos este contato para desbloquear o acesso e enviar alertas criticos.
            </span>
          </div>
        </>
      )}
    </InfoCard>
  );
};

export default SecurityStatusCard;
