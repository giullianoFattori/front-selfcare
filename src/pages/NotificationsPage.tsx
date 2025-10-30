import { useState } from 'react';
import classNames from 'classnames';

import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';

const NotificationsPage = (): JSX.Element => {
  const [importantEmails, setImportantEmails] = useState(true);

  return (
    <div className="mx-auto flex w-full max-w-[72rem] flex-col gap-6">
      <header className="flex flex-col gap-2">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-neutral-400">
          Conta &gt; Notificacoes
        </nav>
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Notificacoes</h1>
          <p className="text-sm text-neutral-500">Escolha como deseja receber avisos importantes.</p>
        </div>
      </header>

      <InfoCard
        title="Alertas essenciais"
        description="Controla e-mails relacionados a seguranca, faturamento e comunicados criticos."
        action={
          <Button variant="secondary" fullWidth className="sm:w-auto">
            Configurar detalhadamente
          </Button>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-12"
      >
        <div className="md:col-span-12 flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-neutral-900">Receber e-mails importantes</p>
              <p className="text-xs text-neutral-500">
                Inclui confirmacoes de login, alertas de seguranca e faturas.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={importantEmails}
              onClick={() => setImportantEmails((prev) => !prev)}
              className={classNames(
                'relative inline-flex h-6 w-11 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300',
                importantEmails
                  ? 'border-primary-600 bg-primary-600'
                  : 'border-neutral-300 bg-neutral-200'
              )}
            >
              <span
                className={classNames(
                  'inline-block h-5 w-5 rounded-full bg-white transition-transform',
                  importantEmails ? 'translate-x-[19px]' : 'translate-x-[2px]'
                )}
              />
            </button>
          </div>
        </div>
      </InfoCard>
    </div>
  );
};

export default NotificationsPage;
