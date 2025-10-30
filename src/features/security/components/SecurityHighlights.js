import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
const securitySettings = [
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
const statusCopy = {
    enabled: 'Ativado',
    disabled: 'Desativado'
};
const statusTone = {
    enabled: 'success',
    disabled: 'warning'
};
const SecurityHighlights = () => {
    return (_jsx(InfoCard, { title: "Protecoes de seguranca", description: "Acompanhe rapidamente as principais configuracoes da conta.", action: _jsx(Button, { variant: "secondary", className: "sm:w-auto", fullWidth: true, children: "Gerenciar seguranca" }), bodyClassName: "grid gap-4 text-sm text-neutral-600", children: securitySettings.map((setting) => (_jsxs("div", { className: "flex flex-col gap-2 rounded-2xl border border-neutral-200 bg-white p-4", children: [_jsxs("div", { className: "flex items-center justify-between gap-2", children: [_jsx("h3", { className: "text-base font-semibold text-neutral-800", children: setting.title }), _jsx(StatusBadge, { tone: statusTone[setting.status], children: statusCopy[setting.status] })] }), _jsx("p", { className: "text-sm text-neutral-500", children: setting.description })] }, setting.id))) }));
};
export default SecurityHighlights;
