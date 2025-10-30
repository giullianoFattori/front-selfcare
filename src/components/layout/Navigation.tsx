import classNames from 'classnames';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

const iconClasses = 'h-6 w-6 flex-none';

const SummaryIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 7.5h16" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 12h10" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 16.5h6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="4" y="4" width="16" height="16" rx="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShieldIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      d="M12 3.5 5.5 6v5.5c0 4.1 2.7 7.9 6.5 9 3.8-1.1 6.5-4.9 6.5-9V6L12 3.5Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9.5 12.25 11 13.75 14.5 9.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BillingIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3.5" y="5.5" width="17" height="13" rx="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 9.5h16" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 15h2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SlidersIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M7 7.5v11" strokeLinecap="round" />
    <path d="M17 5.5v11" strokeLinecap="round" />
    <circle cx="7" cy="11.5" r="2.5" />
    <circle cx="17" cy="15.5" r="2.5" />
  </svg>
);

const BellIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      d="M18 14.5V11a6 6 0 0 0-12 0v3.5l-1.5 2v.5h15v-.5l-1.5-2Z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M10 19.5a2 2 0 0 0 4 0" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HelpIcon = (): JSX.Element => (
  <svg className={iconClasses} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="8.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 16.25v-.5" strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M9.5 9.75a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface NavigationItem {
  to: string;
  label: string;
  exact?: boolean;
  icon: ReactNode;
}

const PRIMARY_ITEMS: NavigationItem[] = [
  { to: '/', label: 'Resumo da Conta', exact: true, icon: <SummaryIcon /> },
  { to: '/security', label: 'Seguranca', icon: <ShieldIcon /> },
  { to: '/billing', label: 'Pagamentos & Faturamento', icon: <BillingIcon /> },
  { to: '/preferences', label: 'Preferencias', icon: <SlidersIcon /> },
  { to: '/notifications', label: 'Notificacoes', icon: <BellIcon /> }
];

const UTILITY_ITEMS: NavigationItem[] = [{ to: '/help', label: 'Ajuda & Legal', icon: <HelpIcon /> }];

const renderItem = (item: NavigationItem, surface: 'mobile' | 'desktop'): JSX.Element => (
  <NavLink
    key={item.to}
    to={item.to}
    end={item.exact}
    className={({ isActive }) =>
      classNames(
        'group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300',
        surface === 'mobile'
          ? 'flex min-h-[40px] flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200'
          : 'flex min-h-[48px] w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-colors duration-200',
        surface === 'mobile'
          ? isActive
            ? 'border-primary-300 bg-primary-50 text-primary-700'
            : 'border-transparent bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70'
          : isActive
            ? 'bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100'
            : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700'
      )
    }
  >
    <span className="flex items-center gap-2">
      <span className="text-neutral-400 group-hover:text-current">{item.icon}</span>
      <span>{item.label}</span>
    </span>
  </NavLink>
);

const Navigation = (): JSX.Element => {
  return (
    <nav className="w-full text-sm text-neutral-600 lg:max-w-[17rem]">
      <div className="block pb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400 lg:hidden">
        Menu
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 lg:hidden" aria-label="Navegacao da conta">
        {PRIMARY_ITEMS.map((item) => renderItem(item, 'mobile'))}
        {UTILITY_ITEMS.map((item) => renderItem(item, 'mobile'))}
      </div>

      <div className="hidden rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm lg:flex lg:flex-col lg:gap-2">
        <div className="px-1 pb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">Menu</div>
        {PRIMARY_ITEMS.map((item) => renderItem(item, 'desktop'))}
        <div className="my-2 border-t border-neutral-200" />
        {UTILITY_ITEMS.map((item) => renderItem(item, 'desktop'))}
      </div>
    </nav>
  );
};

export default Navigation;
