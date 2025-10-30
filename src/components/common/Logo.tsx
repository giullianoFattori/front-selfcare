const Logo = (): JSX.Element => {
  return (
    <div className="flex items-center gap-2 text-xl font-semibold text-primary-700">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-primary-500 text-white shadow-card">
        GU
      </span>
      <div className="flex flex-col leading-tight">
        <span>Gestão</span>
        <span className="text-sm font-normal text-neutral-500">Conta do Usuário</span>
      </div>
    </div>
  );
};

export default Logo;
