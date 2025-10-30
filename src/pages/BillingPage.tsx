import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import Button from '@components/common/Button';
import { accountSummary } from '@features/account/data/accountSummary';
import { formatDateTime } from '@lib/formatDate';

const BillingPage = (): JSX.Element => {
  const { billing } = accountSummary;
  const paymentFailed = billing.status === 'payment_failed';

  return (
    <div className="grid gap-6">
      <InfoCard
        title="Pagamentos e faturamento"
        description="Gerencie o plano atual e acompanhe as proximas cobrancas."
        action={<Button type="button">Atualizar metodo</Button>}
      >
        {paymentFailed ? (
          <div className="col-span-2 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs font-semibold text-amber-700">
            Falha de pagamento - revise seu metodo de cobranca para evitar suspensoes.
          </div>
        ) : (
          <div className="col-span-2">
            <StatusBadge tone="success">Pagamento em dia</StatusBadge>
          </div>
        )}
        <div className="flex flex-col gap-2 rounded-2xl bg-neutral-100/60 p-4">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">Plano atual</span>
          <span className="text-base font-semibold text-neutral-900">{billing.planName}</span>
          <span className="text-xs text-neutral-500">Renova automaticamente enquanto houver um metodo ativo.</span>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-neutral-100/60 p-4">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">Proxima cobranca</span>
          <span className="text-base font-semibold text-neutral-900">
            {billing.nextChargeAmount} - {formatDateTime(billing.nextChargeDate)}
          </span>
          <span className="text-xs text-neutral-500">Cobraremos no metodo cadastrado abaixo.</span>
        </div>
        <div className="flex flex-col gap-2 rounded-2xl bg-neutral-100/60 p-4">
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">Metodo atual</span>
          <span className="text-base font-semibold text-neutral-900">
            {billing.paymentMethod.brand} - final {billing.paymentMethod.lastFour}
          </span>
          <span className="text-xs text-neutral-500">Voce pode alterar a qualquer momento.</span>
        </div>
      </InfoCard>

      <InfoCard
        title="Historico rapido"
        description="Resumo de cobrancas recentes para facilitar auditoria."
      >
        <div className="col-span-2 overflow-hidden rounded-2xl border border-neutral-200">
          <table className="min-w-full text-left text-sm text-neutral-600">
            <thead className="bg-neutral-100 text-xs uppercase text-neutral-500">
              <tr>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 font-medium">Descricao</th>
                <th className="px-4 py-3 font-medium">Valor</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-neutral-200">
                <td className="px-4 py-3">{formatDateTime('2025-01-15T12:00:00Z')}</td>
                <td className="px-4 py-3">Renovacao do plano {billing.planName}</td>
                <td className="px-4 py-3">{billing.nextChargeAmount}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone="success">Pago</StatusBadge>
                </td>
              </tr>
              <tr className="border-t border-neutral-200">
                <td className="px-4 py-3">{formatDateTime('2024-12-15T12:00:00Z')}</td>
                <td className="px-4 py-3">Renovacao do plano {billing.planName}</td>
                <td className="px-4 py-3">{billing.nextChargeAmount}</td>
                <td className="px-4 py-3">
                  <StatusBadge tone="success">Pago</StatusBadge>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </InfoCard>
    </div>
  );
};

export default BillingPage;
