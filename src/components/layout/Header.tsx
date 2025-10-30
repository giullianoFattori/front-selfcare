import Avatar from '@components/common/Avatar';
import Logo from '@components/common/Logo';

const Header = (): JSX.Element => {
  return (
    <header className="border-b border-neutral-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto flex w-full max-w-[72rem] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <div className="flex items-center gap-4">
          <div className="hidden text-sm font-medium text-neutral-600 sm:flex sm:flex-col sm:items-end">
            <span>Maria Oliveira</span>
            <span className="text-xs text-neutral-400">maria.oliveira@example.com</span>
          </div>
          <Avatar initials="MO" />
        </div>
      </div>
    </header>
  );
};

export default Header;
