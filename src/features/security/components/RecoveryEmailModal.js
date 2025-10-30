import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import Button from '@components/common/Button';
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RecoveryEmailModal = ({ open, initialEmail, onClose, onSubmit }) => {
    const [email, setEmail] = useState(initialEmail ?? '');
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    useEffect(() => {
        if (!open) {
            return;
        }
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                handleClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, email]);
    useEffect(() => {
        if (open) {
            setEmail(initialEmail ?? '');
            setError(null);
        }
    }, [open, initialEmail]);
    if (!open) {
        return null;
    }
    const handleClose = () => {
        setEmail(initialEmail ?? '');
        setError(null);
        onClose();
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError(null);
        if (!emailRegex.test(email)) {
            setError('Informe um e-mail valido.');
            return;
        }
        setIsSubmitting(true);
        try {
            await onSubmit(email.trim());
            handleClose();
        }
        catch (submissionError) {
            setError('Nao foi possivel atualizar agora. Tente novamente.');
        }
        finally {
            setIsSubmitting(false);
        }
    };
    const errorId = error ? 'recovery-email-error' : undefined;
    return (_jsx("div", { className: "fixed inset-0 z-50 flex items-stretch justify-center bg-neutral-900/40 px-0 sm:items-center sm:px-4", children: _jsx("div", { role: "dialog", "aria-modal": "true", "aria-labelledby": "recovery-modal-title", "aria-describedby": "recovery-modal-description", className: "h-full w-full overflow-auto bg-white px-6 py-6 shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl sm:px-6", children: _jsxs("form", { className: "grid gap-4", onSubmit: handleSubmit, children: [_jsxs("div", { children: [_jsx("h2", { id: "recovery-modal-title", className: "text-lg font-semibold text-neutral-900", children: "Atualizar e-mail de recuperacao" }), _jsx("p", { id: "recovery-modal-description", className: "text-sm text-neutral-500", children: "Gerencie o contato usado para desbloquear sua conta e receber alertas." })] }), _jsxs("label", { className: "flex flex-col gap-2 text-sm font-semibold text-neutral-700", children: ["E-mail de recuperacao", _jsx("input", { type: "email", className: "rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300", value: email, onChange: (event) => setEmail(event.target.value), "aria-invalid": Boolean(error), "aria-describedby": errorId, required: true }), error ? (_jsx("span", { id: errorId, className: "text-xs text-amber-600", role: "status", "aria-live": "polite", children: error })) : null] }), _jsxs("div", { className: "flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3", children: [_jsx(Button, { type: "button", variant: "ghost", onClick: handleClose, fullWidth: true, className: "sm:w-auto", children: "Cancelar" }), _jsx(Button, { type: "submit", disabled: isSubmitting, fullWidth: true, className: "sm:w-auto", children: isSubmitting ? 'Enviando...' : 'Salvar e enviar' })] })] }) }) }));
};
export default RecoveryEmailModal;
