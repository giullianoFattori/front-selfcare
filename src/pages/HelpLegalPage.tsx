import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';

const HelpLegalPage = (): JSX.Element => {
  return (
    <div className="mx-auto flex w-full max-w-[72rem] flex-col gap-6">
      <header className="flex flex-col gap-2">
        <nav aria-label="Breadcrumb" className="text-xs font-semibold text-neutral-400">
          Conta &gt; Ajuda &amp; Legal
        </nav>
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Ajuda &amp; Legal</h1>
          <p className="text-sm text-neutral-500">Encontre respostas rapidas ou fale conosco.</p>
        </div>
      </header>

      <InfoCard
        title="Central de ajuda"
        description="Recursos para resolver duvidas e abrir chamados."
        bodyClassName="grid gap-2 text-sm text-neutral-600 md:grid-cols-12"
      >
        <Button variant="ghost" fullWidth className="md:col-span-6 justify-between">
          Perguntas frequentes
          <span className="text-xs text-neutral-400">Ver FAQ</span>
        </Button>
        <Button variant="ghost" fullWidth className="md:col-span-6 justify-between">
          Abrir chamado
          <span className="text-xs text-neutral-400">Enviar mensagem</span>
        </Button>
        <Button variant="ghost" fullWidth className="md:col-span-12 justify-between">
          Termos e privacidade
          <span className="text-xs text-neutral-400">Consultar politicas</span>
        </Button>
      </InfoCard>
    </div>
  );
};

export default HelpLegalPage;
