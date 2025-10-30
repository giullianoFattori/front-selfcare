import type { ChangeEvent, FormEvent } from 'react';
import { useState } from 'react';

import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import { accountSummary } from '@features/account/data/accountSummary';

const inputStyles =
  'w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition focus:outline-none focus:ring-2 focus:ring-primary-300';

const ProfilePage = (): JSX.Element => {
  const { identity } = accountSummary;
  const [formState, setFormState] = useState({
    fullName: identity.fullName,
    email: identity.email.address,
    phone: identity.phoneNumber ?? ''
  });

  const handleChange = (field: 'fullName' | 'email' | 'phone') => (event: ChangeEvent<HTMLInputElement>) => {
    setFormState((prev) => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="grid gap-6">
      <InfoCard
        title="Editar perfil"
        description="Atualize suas informacoes pessoais basicas."
        action={
          <Button type="submit" form="profile-form">
            Salvar alteracoes
          </Button>
        }
      >
        <form id="profile-form" className="col-span-2 grid gap-4" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
            Nome completo
            <input
              className={inputStyles}
              value={formState.fullName}
              onChange={handleChange('fullName')}
              placeholder="Nome completo"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
            E-mail principal
            <input
              type="email"
              className={inputStyles}
              value={formState.email}
              onChange={handleChange('email')}
              placeholder="nome@exemplo.com"
            />
            <span className="text-xs font-normal text-neutral-500">
              Este e o e-mail usado para login e notificacoes importantes.
            </span>
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
            Telefone (opcional)
            <input
              className={inputStyles}
              value={formState.phone}
              onChange={handleChange('phone')}
              placeholder="+55 11 99999-9999"
            />
            <span className="text-xs font-normal text-neutral-500">
              Recomenda-se informar um telefone para verificacoes em duas etapas.
            </span>
          </label>
        </form>
      </InfoCard>

      <InfoCard title="Dicas rapidas" description="Mantenha seus dados sempre atualizados.">
        <div className="col-span-2 grid gap-3 text-sm text-neutral-600">
          <p>
            Garanta que o e-mail principal esteja verificado para evitar bloqueios. Use uma senha forte e unica para
            esta conta.
          </p>
          <p>
            Se voce notar atividades estranhas, altere a senha imediatamente e revise as configuracoes de seguranca.
          </p>
        </div>
      </InfoCard>
    </div>
  );
};

export default ProfilePage;
