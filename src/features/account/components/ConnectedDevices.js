import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';
import { accountSummary } from '@features/account/data/accountSummary';
import { formatDateRelative } from '@lib/formatDate';
const ConnectedDevices = () => {
    return (_jsx(InfoCard, { title: "Dispositivos conectados", description: "Gerencie os dispositivos que t\u00EAm acesso \u00E0 sua conta.", action: _jsx(Button, { variant: "secondary", children: "Ver todos" }), children: accountSummary.devices.map((device) => (_jsxs("div", { className: "flex flex-col gap-2", children: [_jsxs("div", { className: "flex items-center justify-between gap-3", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-base font-semibold text-neutral-800", children: device.name }), _jsx("p", { className: "text-sm text-neutral-500", children: device.location })] }), _jsx(StatusBadge, { tone: device.isTrusted ? 'success' : 'warning', children: device.isTrusted ? 'Dispositivo confiável' : 'Revisar acesso' })] }), _jsxs("span", { className: "text-xs text-neutral-500", children: ["\u00DAltimo acesso: ", formatDateRelative(device.lastActiveAt)] })] }, device.id))) }));
};
export default ConnectedDevices;
