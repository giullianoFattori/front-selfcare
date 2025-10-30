import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import classNames from 'classnames';

import DataItem from '@components/common/DataItem';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import { accountSummary } from '@features/account/data/accountSummary';
import { formatDateTime } from '@lib/formatDate';

const formatBillingSummary = (isoDate: string): string => {
  const formatter = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
  return formatter.format(new Date(isoDate));
};

const AccountOverview = (): JSX.Element => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    accountSummary.notifications.importantEmails
  );

  const { identity, security, billing } = accountSummary;
  const hasRecoveryContact = Boolean(security.recoveryEmail || security.recoveryPhone);
  const billingFailed = billing.status === 'payment_failed';

  const formattedBillingDate = useMemo(
    () => formatBillingSummary(billing.nextChargeDate),
    [billing.nextChargeDate]
  );

  const billingSummary = `${billing.planName} - Proxima ${formattedBillingDate} - Cartao final ${billing.paymentMethod.lastFour}`;
  const lastLoginDisplay = formatDateTime(security.lastLogin.at);

  return (
    <>
      <InfoCard
        title="Identidade"
        description="Dados usados para reconhecer seu perfil e manter contato."
        action={
          <Link to="/profile" className="btn-secondary w-full sm:w-auto">
            Editar perfil
          </Link>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
        footer={
          <Link to="/profile" className="font-semibold text-primary-700 hover:text-primary-800">
            Ver detalhes
          </Link>
        }
      >
        <DataItem className="md:col-span-6" label="Nome completo" value={identity.fullName} />

        <DataItem
          className="md:col-span-6"
          label="E-mail principal"
          value={
            <div className="flex flex-wrap items-center gap-3">
              <span>{identity.email.address}</span>
              {identity.email.verified ? (
                <StatusBadge tone="success">Verificado</StatusBadge>
              ) : (
                <button
                  type="button"
                  className="text-xs font-semibold text-primary-700 underline-offset-2 hover:text-primary-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
                >
                  Reenviar verificacao
                </button>
              )}
            </div>
          }
          helperText="Usado para login e alertas."
        />

        <DataItem
          className="md:col-span-6"
          label="Telefone"
          value={
            identity.phoneNumber ? (
              identity.phoneNumber
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-neutral-600">Telefone nao adicionado</span>
                <button
                  type="button"
                  className="text-xs font-semibold text-primary-700 underline-offset-2 hover:text-primary-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
                >
                  Adicionar telefone
                </button>
              </div>
            )
          }
          helperText="Opcional, auxilia em recuperacao e verificacoes."
        />
      </InfoCard>

      <InfoCard
        title="Seguranca"
        description="Resumo da protecao da conta e contatos de recuperacao."
        action={
          <Link to="/security" className="btn-secondary w-full sm:w-auto">
            Trocar senha
          </Link>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
        footer={
          <Link to="/security" className="font-semibold text-primary-700 hover:text-primary-800">
            Ver detalhes
          </Link>
        }
      >
        <div className="md:col-span-12 flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3">
          <StatusBadge tone={hasRecoveryContact ? 'success' : 'warning'}>
            {hasRecoveryContact ? 'Seguro' : 'Atencao'}
          </StatusBadge>
          <span className="text-sm text-neutral-600">
            {hasRecoveryContact
              ? 'Email de recuperacao configurado.'
              : 'Adicione um contato de recuperacao para desbloquear o acesso rapidamente.'}
          </span>
        </div>

        {!hasRecoveryContact ? (
          <div
            className="md:col-span-12 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700"
            role="status"
            aria-live="polite"
          >
            Sem e-mail de recuperacao configurado.
            <button
              type="button"
              className="ml-2 text-xs font-semibold text-primary-700 underline-offset-2 hover:text-primary-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
            >
              Adicionar agora
            </button>
          </div>
        ) : null}

        <DataItem
          className="md:col-span-6"
          label="Ultimo acesso"
          value={
            <div className="flex flex-col gap-1">
              <span>{lastLoginDisplay}</span>
              <span className="text-xs font-medium text-neutral-500">
                {[security.lastLogin.device, security.lastLogin.location].filter(Boolean).join(' - ') ||
                  'Dispositivo nao informado'}
              </span>
            </div>
          }
          helperText="Revise sempre que notar atividades diferentes."
        />

        <DataItem
          className="md:col-span-6"
          label="Recuperacao"
          value={
            hasRecoveryContact ? (
              <div className="flex flex-col gap-1">
                {security.recoveryEmail ? <span>{security.recoveryEmail}</span> : null}
                {security.recoveryPhone ? <span>{security.recoveryPhone}</span> : null}
              </div>
            ) : (
              'Nao configurado'
            )
          }
          helperText="Usado para desbloquear acesso rapidamente."
        />
      </InfoCard>

      <InfoCard
        title="Pagamentos"
        description="Plano atual, proxima cobranca e metodo."
        action={
          <Link to="/billing" className="btn-secondary w-full sm:w-auto">
            Gerenciar pagamento
          </Link>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
        footer={
          <Link to="/billing" className="font-semibold text-primary-700 hover:text-primary-800">
            Ver detalhes
          </Link>
        }
      >
        {billingFailed ? (
          <div
            className="md:col-span-12 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-700"
            role="status"
            aria-live="polite"
          >
            Falha de pagamento - atualize o metodo para evitar interrupcoes.
          </div>
        ) : null}

        <div className="md:col-span-12 rounded-2xl bg-neutral-100/70 px-4 py-3 text-sm font-semibold text-neutral-800">
          {billingSummary}
        </div>

        <DataItem
          className="md:col-span-4"
          label="Plano"
          value={billing.planName}
          helperText="Resumo rapido do que voce assina atualmente."
        />
        <DataItem
          className="md:col-span-4"
          label="Proxima cobranca"
          value={billing.nextChargeAmount}
          helperText={formattedBillingDate}
        />
        <DataItem
          className="md:col-span-4"
          label="Metodo"
          value={`${billing.paymentMethod.brand} - final ${billing.paymentMethod.lastFour}`}
          helperText="Cartao usado para cobrancas recorrentes."
        />
      </InfoCard>

      <InfoCard
        title="Notificacoes"
        description="Receba alertas importantes sobre a conta."
        action={
          <Link to="/notifications" className="btn-secondary w-full sm:w-auto">
            Preferencias
          </Link>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
        footer={
          <Link to="/notifications" className="font-semibold text-primary-700 hover:text-primary-800">
            Ver detalhes
          </Link>
        }
      >
        <div className="md:col-span-12 flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold text-neutral-900">
              Receber e-mails importantes
            </span>
            <span className="text-xs text-neutral-500">
              Alertas de seguranca, confirmacoes de login e mensagens sobre cobranca.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notificationsEnabled}
            onClick={() => setNotificationsEnabled((prev) => !prev)}
            className={classNames(
              'relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300',
              notificationsEnabled
                ? 'border-primary-600 bg-primary-600'
                : 'border-neutral-300 bg-neutral-200'
            )}
          >
            <span
              className={classNames(
                'inline-block h-5 w-5 rounded-full bg-white transition-transform',
                notificationsEnabled ? 'translate-x-[19px]' : 'translate-x-[2px]'
              )}
            />
          </button>
        </div>
      </InfoCard>

      <InfoCard
        title="Ajuda rapida"
        description="Encontre suporte ou acesse a documentacao legal."
        bodyClassName="grid gap-2 text-sm text-neutral-600 md:grid-cols-12"
      >
        <Link
          to="/help"
          className="md:col-span-6 inline-flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
        >
          Central de ajuda
          <span className="text-xs font-medium text-primary-600">Ver FAQ</span>
        </Link>
        <a
          href="mailto:suporte@example.com"
          className="md:col-span-6 inline-flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
        >
          Falar com o suporte
          <span className="text-xs font-medium text-primary-600">E-mail</span>
        </a>
        <a
          href="https://status.example.com"
          target="_blank"
          rel="noreferrer"
          className="md:col-span-12 inline-flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
        >
          Termos e privacidade
          <span className="text-xs font-medium text-neutral-500">status.example.com</span>
        </a>
      </InfoCard>
    </>
  );
};

export default AccountOverview;
