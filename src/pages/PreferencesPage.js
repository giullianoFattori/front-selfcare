import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import PreferenceSummary from '@features/preferences/components/PreferenceSummary';
const PreferencesPage = () => {
    return (_jsxs("div", { className: "grid gap-6", children: [_jsx(PreferenceSummary, {}), _jsx(InfoCard, { title: "Privacidade e personalizacao", description: "Controle como seus dados sao utilizados em toda a plataforma.", action: _jsx(Button, { variant: "secondary", fullWidth: true, className: "sm:w-auto", children: "Gerenciar privacidade" }), bodyClassName: "grid gap-4 text-sm text-neutral-600", children: _jsx("p", { className: "rounded-2xl border border-neutral-200 bg-neutral-50 p-4", children: "Ajuste recomendacoes, anuncios e historico de atividades a qualquer momento. Suas preferencias permanecem aplicadas sempre que voce acessar a conta." }) })] }));
};
export default PreferencesPage;
