import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import { formatDateTime } from '@lib/formatDate';
const SecurityStatusCard = ({ lastLoginAt, lastLoginDevice, lastLoginLocation, recoveryEmail, isLoading = false, error = null, onRetry, onEditRecovery, onAddRecovery }) => {
    const isConfigured = Boolean(recoveryEmail);
    const statusTone = isConfigured ? 'success' : 'warning';
    const statusLabel = isConfigured ? 'Seguro' : 'Atencao';
    const statusMessage = isConfigured
        ? 'Email de recuperacao configurado.'
        : 'Adicione um e-mail para recuperar a conta com rapidez.';
    const buttonLabel = isConfigured ? 'Editar e-mail de recuperacao' : 'Definir e-mail de recuperacao';
    const handleButtonClick = isConfigured ? onEditRecovery : onAddRecovery;
    const action = isLoading
        ? undefined
        : (_jsx(Button, { variant: "secondary", onClick: handleButtonClick, fullWidth: true, className: "sm:w-auto", children: buttonLabel }));
    return (_jsx(InfoCard, { title: "Status rapido", description: "Situacao geral da protecao da conta.", action: action, bodyClassName: "grid gap-4 text-sm text-neutral-600 md:grid-cols-12", children: isLoading ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "md:col-span-12 h-14 animate-pulse rounded-2xl bg-neutral-200/70" }), _jsx("div", { className: "md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" }), _jsx("div", { className: "md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" })] })) : error ? (_jsxs("div", { className: "md:col-span-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3", role: "status", "aria-live": "polite", children: [_jsx("span", { className: "text-sm font-semibold text-amber-700", children: error }), onRetry ? (_jsx(Button, { variant: "secondary", onClick: onRetry, fullWidth: true, className: "sm:w-auto", children: "Tentar novamente" })) : null] })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "md:col-span-12 flex flex-col gap-3 rounded-2xl bg-neutral-50 p-4 md:flex-row md:items-center md:justify-between", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(StatusBadge, { tone: statusTone, children: statusLabel }), _jsx("span", { className: "text-sm text-neutral-600", children: statusMessage })] }) }), _jsxs("div", { className: "md:col-span-6 flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4", children: [_jsx("span", { className: "text-xs font-semibold uppercase tracking-wide text-neutral-500", children: "Ultimo acesso" }), _jsx("span", { className: "text-base font-semibold text-neutral-900", children: lastLoginAt ? formatDateTime(lastLoginAt) : 'Sem informacao' }), _jsx("span", { className: "text-xs text-neutral-500", children: [lastLoginDevice, lastLoginLocation].filter(Boolean).join(' · ') || 'Dispositivo nao informado' })] }), _jsxs("div", { className: "md:col-span-6 flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4", children: [_jsx("span", { className: "text-xs font-semibold uppercase tracking-wide text-neutral-500", children: "Recuperacao" }), _jsx("span", { className: "text-base font-semibold text-neutral-900", children: recoveryEmail ?? 'Nao configurado' }), _jsx("span", { className: "text-xs text-neutral-500", children: "Usaremos este contato para desbloquear o acesso e enviar alertas criticos." })] })] })) }));
};
export default SecurityStatusCard;
