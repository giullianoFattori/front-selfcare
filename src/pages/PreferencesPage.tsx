import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import PreferenceSummary from '@features/preferences/components/PreferenceSummary';

const PreferencesPage = (): JSX.Element => {
  return (
    <div className="grid gap-6">
      <PreferenceSummary />
      <InfoCard
        title="Privacidade e personalizacao"
        description="Controle como seus dados sao utilizados em toda a plataforma."
        action={
          <Button variant="secondary" fullWidth className="sm:w-auto">
            Gerenciar privacidade
          </Button>
        }
        bodyClassName="grid gap-4 text-sm text-neutral-600"
      >
        <p className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
          Ajuste recomendacoes, anuncios e historico de atividades a qualquer momento. Suas
          preferencias permanecem aplicadas sempre que voce acessar a conta.
        </p>
      </InfoCard>
    </div>
  );
};

export default PreferencesPage;
