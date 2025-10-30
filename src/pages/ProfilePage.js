import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import { accountSummary } from '@features/account/data/accountSummary';
const inputStyles = 'w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition focus:outline-none focus:ring-2 focus:ring-primary-300';
const ProfilePage = () => {
    const { identity } = accountSummary;
    const [formState, setFormState] = useState({
        fullName: identity.fullName,
        email: identity.email.address,
        phone: identity.phoneNumber ?? ''
    });
    const handleChange = (field) => (event) => {
        setFormState((prev) => ({
            ...prev,
            [field]: event.target.value
        }));
    };
    const handleSubmit = (event) => {
        event.preventDefault();
    };
    return (_jsxs("div", { className: "grid gap-6", children: [_jsx(InfoCard, { title: "Editar perfil", description: "Atualize suas informacoes pessoais basicas.", action: _jsx(Button, { type: "submit", form: "profile-form", children: "Salvar alteracoes" }), children: _jsxs("form", { id: "profile-form", className: "col-span-2 grid gap-4", onSubmit: handleSubmit, children: [_jsxs("label", { className: "flex flex-col gap-2 text-sm font-semibold text-neutral-700", children: ["Nome completo", _jsx("input", { className: inputStyles, value: formState.fullName, onChange: handleChange('fullName'), placeholder: "Nome completo" })] }), _jsxs("label", { className: "flex flex-col gap-2 text-sm font-semibold text-neutral-700", children: ["E-mail principal", _jsx("input", { type: "email", className: inputStyles, value: formState.email, onChange: handleChange('email'), placeholder: "nome@exemplo.com" }), _jsx("span", { className: "text-xs font-normal text-neutral-500", children: "Este e o e-mail usado para login e notificacoes importantes." })] }), _jsxs("label", { className: "flex flex-col gap-2 text-sm font-semibold text-neutral-700", children: ["Telefone (opcional)", _jsx("input", { className: inputStyles, value: formState.phone, onChange: handleChange('phone'), placeholder: "+55 11 99999-9999" }), _jsx("span", { className: "text-xs font-normal text-neutral-500", children: "Recomenda-se informar um telefone para verificacoes em duas etapas." })] })] }) }), _jsx(InfoCard, { title: "Dicas rapidas", description: "Mantenha seus dados sempre atualizados.", children: _jsxs("div", { className: "col-span-2 grid gap-3 text-sm text-neutral-600", children: [_jsx("p", { children: "Garanta que o e-mail principal esteja verificado para evitar bloqueios. Use uma senha forte e unica para esta conta." }), _jsx("p", { children: "Se voce notar atividades estranhas, altere a senha imediatamente e revise as configuracoes de seguranca." })] }) })] }));
};
export default ProfilePage;
