import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import classNames from 'classnames';
import { NavLink } from 'react-router-dom';
const iconClasses = 'h-6 w-6 flex-none';
const SummaryIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("path", { d: "M4 7.5h16", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M4 12h10", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M4 16.5h6", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("rect", { x: "4", y: "4", width: "16", height: "16", rx: "4", strokeLinecap: "round", strokeLinejoin: "round" })] }));
const ShieldIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("path", { d: "M12 3.5 5.5 6v5.5c0 4.1 2.7 7.9 6.5 9 3.8-1.1 6.5-4.9 6.5-9V6L12 3.5Z", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M9.5 12.25 11 13.75 14.5 9.75", strokeLinecap: "round", strokeLinejoin: "round" })] }));
const BillingIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("rect", { x: "3.5", y: "5.5", width: "17", height: "13", rx: "3", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M4 9.5h16", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M8 15h2", strokeLinecap: "round", strokeLinejoin: "round" })] }));
const SlidersIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("path", { d: "M7 7.5v11", strokeLinecap: "round" }), _jsx("path", { d: "M17 5.5v11", strokeLinecap: "round" }), _jsx("circle", { cx: "7", cy: "11.5", r: "2.5" }), _jsx("circle", { cx: "17", cy: "15.5", r: "2.5" })] }));
const BellIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("path", { d: "M18 14.5V11a6 6 0 0 0-12 0v3.5l-1.5 2v.5h15v-.5l-1.5-2Z", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M10 19.5a2 2 0 0 0 4 0", strokeLinecap: "round", strokeLinejoin: "round" })] }));
const HelpIcon = () => (_jsxs("svg", { className: iconClasses, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", children: [_jsx("circle", { cx: "12", cy: "12", r: "8.5", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M12 16.25v-.5", strokeLinecap: "round", strokeLinejoin: "round" }), _jsx("path", { d: "M9.5 9.75a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.45", strokeLinecap: "round", strokeLinejoin: "round" })] }));
const PRIMARY_ITEMS = [
    { to: '/', label: 'Resumo da Conta', exact: true, icon: _jsx(SummaryIcon, {}) },
    { to: '/security', label: 'Seguranca', icon: _jsx(ShieldIcon, {}) },
    { to: '/billing', label: 'Pagamentos & Faturamento', icon: _jsx(BillingIcon, {}) },
    { to: '/preferences', label: 'Preferencias', icon: _jsx(SlidersIcon, {}) },
    { to: '/notifications', label: 'Notificacoes', icon: _jsx(BellIcon, {}) }
];
const UTILITY_ITEMS = [{ to: '/help', label: 'Ajuda & Legal', icon: _jsx(HelpIcon, {}) }];
const renderItem = (item, surface) => (_jsx(NavLink, { to: item.to, end: item.exact, className: ({ isActive }) => classNames('group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300', surface === 'mobile'
        ? 'flex min-h-[40px] flex-none items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-200'
        : 'flex min-h-[48px] w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-colors duration-200', surface === 'mobile'
        ? isActive
            ? 'border-primary-300 bg-primary-50 text-primary-700'
            : 'border-transparent bg-neutral-100 text-neutral-600 hover:bg-neutral-200/70'
        : isActive
            ? 'bg-primary-50 text-primary-700 shadow-sm ring-1 ring-primary-100'
            : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700'), children: _jsxs("span", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-neutral-400 group-hover:text-current", children: item.icon }), _jsx("span", { children: item.label })] }) }, item.to));
const Navigation = () => {
    return (_jsxs("nav", { className: "w-full text-sm text-neutral-600 lg:max-w-[17rem]", children: [_jsx("div", { className: "block pb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400 lg:hidden", children: "Menu" }), _jsxs("div", { className: "flex gap-2 overflow-x-auto pb-4 lg:hidden", "aria-label": "Navegacao da conta", children: [PRIMARY_ITEMS.map((item) => renderItem(item, 'mobile')), UTILITY_ITEMS.map((item) => renderItem(item, 'mobile'))] }), _jsxs("div", { className: "hidden rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm lg:flex lg:flex-col lg:gap-2", children: [_jsx("div", { className: "px-1 pb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400", children: "Menu" }), PRIMARY_ITEMS.map((item) => renderItem(item, 'desktop')), _jsx("div", { className: "my-2 border-t border-neutral-200" }), UTILITY_ITEMS.map((item) => renderItem(item, 'desktop'))] })] }));
};
export default Navigation;
