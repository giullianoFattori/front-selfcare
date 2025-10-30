import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import type { SecuritySetting } from '@/types/account';

const securitySettings: SecuritySetting[] = [
  {
    id: 'two-factor',
    title: 'Verificacao em duas etapas',
    description: 'Protege sua conta exigindo uma segunda etapa de verificacao.',
    status: 'enabled'
  },
  {
    id: 'alerts',
    title: 'Alertas de seguranca',
    description: 'Receba notificacoes quando atividades suspeitas forem detectadas.',
    status: 'enabled'
  },
  {
    id: 'less-secure-apps',
    title: 'Aplicativos menos seguros',
    description: 'Bloqueie acessos de aplicativos que nao suportam padroes modernos.',
    status: 'disabled'
  }
];

const statusCopy: Record<SecuritySetting['status'], string> = {
  enabled: 'Ativado',
  disabled: 'Desativado'
};

const statusTone: Record<SecuritySetting['status'], Parameters<typeof StatusBadge>[0]['tone']> = {
  enabled: 'success',
  disabled: 'warning'
};

const SecurityHighlights = (): JSX.Element => {
  return (
    <InfoCard
      title="Protecoes de seguranca"
      description="Acompanhe rapidamente as principais configuracoes da conta."
      action={
        <Button variant="secondary" className="sm:w-auto" fullWidth>
          Gerenciar seguranca
        </Button>
      }
      bodyClassName="grid gap-4 text-sm text-neutral-600"
    >
      {securitySettings.map((setting) => (
        <div key={setting.id} className="flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-neutral-800">{setting.title}</h3>
            <StatusBadge tone={statusTone[setting.status]}>{statusCopy[setting.status]}</StatusBadge>
          </div>
          <p className="text-sm text-neutral-500">{setting.description}</p>
        </div>
      ))}
    </InfoCard>
  );
};

export default SecurityHighlights;
