import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
const preferenceSettings = [
    {
        id: 'language',
        title: 'Idioma',
        description: 'Defina o idioma utilizado na plataforma.',
        value: 'Portugues (Brasil)'
    },
    {
        id: 'personalization',
        title: 'Personalizacao',
        description: 'Controle como seus dados sao usados para personalizar experiencias.',
        value: 'Personalizacao otimizada'
    },
    {
        id: 'ads',
        title: 'Preferencias de anuncios',
        description: 'Gerencie os anuncios exibidos com base nas suas atividades.',
        value: 'Anuncios personalizados ativos'
    }
];
const PreferenceSummary = () => {
    return (_jsx(InfoCard, { title: "Preferencias da conta", description: "Ajuste como a plataforma se adapta as suas necessidades.", action: _jsx(Button, { variant: "secondary", fullWidth: true, className: "sm:w-auto", children: "Editar preferencias" }), bodyClassName: "grid gap-4 text-sm text-neutral-600 md:grid-cols-3", children: preferenceSettings.map((setting) => (_jsxs("div", { className: "flex flex-col gap-1 rounded-2xl border border-neutral-200 bg-white p-4", children: [_jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-neutral-500", children: setting.title }), _jsx("span", { className: "text-base font-semibold text-neutral-900", children: setting.value }), _jsx("p", { className: "text-sm text-neutral-500", children: setting.description })] }, setting.id))) }));
};
export default PreferenceSummary;
