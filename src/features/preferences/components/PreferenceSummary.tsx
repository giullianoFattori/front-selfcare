import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import type { PreferenceSetting } from '@/types/account';

const preferenceSettings: PreferenceSetting[] = [
  {
    id: 'language',
    title: 'Idioma',
    description: 'Defina o idioma utilizado na plataforma.',
    value: 'Portugues (Brasil)'
  },
  {
    id: 'personalization',
    title: 'Personalizacao',
    description: 'Controle como seus dados sao usados para personalizar experiencias.',
    value: 'Personalizacao otimizada'
  },
  {
    id: 'ads',
    title: 'Preferencias de anuncios',
    description: 'Gerencie os anuncios exibidos com base nas suas atividades.',
    value: 'Anuncios personalizados ativos'
  }
];

const PreferenceSummary = (): JSX.Element => {
  return (
    <InfoCard
      title="Preferencias da conta"
      description="Ajuste como a plataforma se adapta as suas necessidades."
      action={
        <Button variant="secondary" fullWidth className="sm:w-auto">
          Editar preferencias
        </Button>
      }
      bodyClassName="grid gap-4 text-sm text-neutral-600 md:grid-cols-3"
    >
      {preferenceSettings.map((setting) => (
        <div
          key={setting.id}
          className="flex flex-col gap-1 rounded-2xl border border-neutral-200 bg-white p-4"
        >
          <span className="text-xs font-medium uppercase tracking-wide text-neutral-500">
            {setting.title}
          </span>
          <span className="text-base font-semibold text-neutral-900">{setting.value}</span>
          <p className="text-sm text-neutral-500">{setting.description}</p>
        </div>
      ))}
    </InfoCard>
  );
};

export default PreferenceSummary;
