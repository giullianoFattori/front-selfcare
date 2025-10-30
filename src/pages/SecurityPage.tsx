import { useEffect, useMemo, useState } from 'react';

import Button from '@components/common/Button';
import SecurityStatusCard from '@features/security/components/SecurityStatusCard';
import ChangePasswordForm from '@features/security/components/ChangePasswordForm';
import RecentActivityList, {
  type RecentActivityItem
} from '@features/security/components/RecentActivityList';
import RecoveryEmailModal from '@features/security/components/RecoveryEmailModal';
import { accountSummary } from '@features/account/data/accountSummary';
import { recentSecurityActivity } from '@features/security/data/recentActivity';
import { trackEvent } from '@lib/telemetry';

type ToastTone = 'success' | 'error';

const SecurityPage = (): JSX.Element => {
  const [isLoading, setIsLoading] = useState(true);
  const [statusError, setStatusError] = useState(false);
  const [activityError, setActivityError] = useState(false);
  const [securityData, setSecurityData] = useState(accountSummary.security);
  const [activityItems, setActivityItems] = useState<RecentActivityItem[]>([]);

  const [recoveryModalOpen, setRecoveryModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: ToastTone } | null>(null);
  const [sessionMessage, setSessionMessage] = useState<string | null>(null);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const showToast = (message: string, tone: ToastTone): void => {
    setToast({ message, tone });
  };

  const loadData = (): void => {
    setIsLoading(true);
    setSessionMessage(null);

    setTimeout(() => {
      if (!statusError) {
        setSecurityData(accountSummary.security);
      }
      if (!activityError) {
        setActivityItems(
          recentSecurityActivity.map((activity) => ({
            id: activity.id,
            deviceLabel: `${activity.platform} - ${activity.browser}`,
            locationLabel: activity.location,
            date: activity.timestamp
          }))
        );
      }
      setIsLoading(false);
    }, 600);
  };

  useEffect(() => {
    trackEvent('sec_view');
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRetryStatus = (): void => {
    setStatusError(false);
    loadData();
  };

  const handleRetryActivity = (): void => {
    setActivityError(false);
    loadData();
  };

  const handleRecoverySubmit = async (email: string): Promise<void> => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSecurityData((prev) =>
        prev
          ? {
              ...prev,
              recoveryEmail: email
            }
          : prev
      );
      trackEvent('sec_recovery_save', { status: 'success' });
      showToast('E-mail de recuperacao salvo.', 'success');
    } catch (error) {
      trackEvent('sec_recovery_save', { status: 'failure' });
      showToast('Nao foi possivel salvar o e-mail.', 'error');
      throw error;
    }
  };

  const handlePasswordSuccess = (): void => {
    trackEvent('sec_change_password_submit', { status: 'success' });
    showToast('Senha alterada.', 'success');
  };

  const handlePasswordError = (type: 'known' | 'generic'): void => {
    if (type === 'known') {
      showToast('Senha atual incorreta.', 'error');
      trackEvent('sec_change_password_submit', { status: 'failure', reason: 'current_password' });
      return;
    }
    showToast('Tente novamente.', 'error');
    trackEvent('sec_change_password_submit', { status: 'failure', reason: 'generic' });
  };

  const handleSessionConfirm = async (): Promise<void> => {
    trackEvent('sec_signout_all', { action: 'confirm' });
    setConfirmDialogOpen(false);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setSessionMessage('Sessoes encerradas.');
      showToast('Sessoes encerradas.', 'success');
      trackEvent('sec_signout_all', { status: 'success' });
    } catch (error) {
      showToast('Nao foi possivel encerrar as sessoes.', 'error');
      trackEvent('sec_signout_all', { status: 'failure' });
    }
  };

  const skeleton = useMemo(
    () => (
      <div className="flex flex-col gap-6">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <div className="mb-4 h-5 w-40 animate-pulse rounded bg-neutral-200" />
          <div className="mb-6 h-4 w-56 animate-pulse rounded bg-neutral-200" />
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-12 h-14 animate-pulse rounded-2xl bg-neutral-200/70" />
            <div className="md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" />
            <div className="md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" />
          </div>
        </div>
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <div className="mb-4 h-5 w-44 animate-pulse rounded bg-neutral-200" />
          <div className="mb-6 h-4 w-60 animate-pulse rounded bg-neutral-200" />
          <div className="grid gap-3 md:grid-cols-12">
            <div className="md:col-span-7 flex flex-col gap-3">
              {[0, 1, 2].map((index) => (
                <div key={index} className="h-11 animate-pulse rounded-xl bg-neutral-200/70" />
              ))}
            </div>
            <div className="md:col-span-5 h-32 animate-pulse rounded-2xl bg-neutral-200/70" />
          </div>
          <div className="mt-6 h-10 w-32 animate-pulse rounded-xl bg-neutral-200" />
        </div>
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-card">
          <div className="mb-4 h-5 w-40 animate-pulse rounded bg-neutral-200" />
          <div className="mb-6 h-4 w-56 animate-pulse rounded bg-neutral-200" />
          <div className="grid gap-3 md:grid-cols-2">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="h-20 animate-pulse rounded-2xl bg-neutral-200/70" />
            ))}
          </div>
          <div className="mt-6 h-4 w-48 animate-pulse rounded bg-neutral-200" />
        </div>
      </div>
    ),
    []
  );

  const toastClasses =
    toast?.tone === 'error'
      ? 'border-amber-200 bg-amber-50 text-amber-700'
      : 'border-green-200 bg-green-50 text-green-700';

  return (
    <div className="mx-auto flex w-full max-w-[72rem] flex-col gap-6">
      <header className="flex flex-col gap-2">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-neutral-400">
          Conta &gt; Seguranca
        </nav>
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Seguranca</h1>
          <p className="text-sm text-neutral-500">Gerencie a protecao da sua conta.</p>
        </div>
      </header>

      {toast ? (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm ${toastClasses}`}
          role="status"
          aria-live="polite"
        >
          {toast.message}
        </div>
      ) : null}

      {isLoading ? (
        skeleton
      ) : (
        <div className="flex flex-col gap-6">
          <div>
            <SecurityStatusCard
              lastLoginAt={securityData?.lastLogin.at}
              lastLoginDevice={securityData?.lastLogin.device}
              lastLoginLocation={securityData?.lastLogin.location}
              recoveryEmail={securityData?.recoveryEmail}
              error={statusError ? 'Nao foi possivel carregar os dados.' : null}
              onRetry={statusError ? handleRetryStatus : undefined}
              onEditRecovery={() => setRecoveryModalOpen(true)}
              onAddRecovery={() => setRecoveryModalOpen(true)}
            />
          </div>

          <div>
            <ChangePasswordForm onSuccess={handlePasswordSuccess} onError={handlePasswordError} />
          </div>

          <div>
            <RecentActivityList
              items={activityItems}
              error={activityError ? 'Nao foi possivel carregar os dados.' : null}
              infoMessage={sessionMessage}
              onRetry={activityError ? handleRetryActivity : undefined}
              onSeeAll={() => trackEvent('sec_activity_see_all')}
              onSignOutAll={() => {
                setConfirmDialogOpen(true);
                trackEvent('sec_signout_all', { action: 'prompt' });
              }}
            />
          </div>
        </div>
      )}

      <RecoveryEmailModal
        open={recoveryModalOpen}
        initialEmail={securityData?.recoveryEmail}
        onClose={() => setRecoveryModalOpen(false)}
        onSubmit={handleRecoverySubmit}
      />

      {confirmDialogOpen ? (
        <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-neutral-900/50 px-0 sm:items-center sm:px-4">
          <div
            className="h-full w-full bg-white p-6 shadow-xl sm:h-auto sm:max-w-sm sm:rounded-2xl"
            role="dialog"
            aria-modal="true"
          >
            <h2 className="text-lg font-semibold text-neutral-900">Encerrar todas as sessoes?</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Voce saira de todos os dispositivos. Continuar?
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setConfirmDialogOpen(false)}
                fullWidth
                className="sm:w-auto"
              >
                Cancelar
              </Button>
              <Button
                type="button"
                variant="outline-danger"
                onClick={handleSessionConfirm}
                fullWidth
                className="sm:w-auto"
              >
                Encerrar sessoes
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default SecurityPage;
