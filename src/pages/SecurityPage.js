import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useState } from 'react';
import Button from '@components/common/Button';
import SecurityStatusCard from '@features/security/components/SecurityStatusCard';
import ChangePasswordForm from '@features/security/components/ChangePasswordForm';
import RecentActivityList from '@features/security/components/RecentActivityList';
import RecoveryEmailModal from '@features/security/components/RecoveryEmailModal';
import { accountSummary } from '@features/account/data/accountSummary';
import { recentSecurityActivity } from '@features/security/data/recentActivity';
import { trackEvent } from '@lib/telemetry';
const SecurityPage = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [statusError, setStatusError] = useState(false);
    const [activityError, setActivityError] = useState(false);
    const [securityData, setSecurityData] = useState(accountSummary.security);
    const [activityItems, setActivityItems] = useState([]);
    const [recoveryModalOpen, setRecoveryModalOpen] = useState(false);
    const [toast, setToast] = useState(null);
    const [sessionMessage, setSessionMessage] = useState(null);
    const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
    const showToast = (message, tone) => {
        setToast({ message, tone });
    };
    const loadData = () => {
        setIsLoading(true);
        setSessionMessage(null);
        setTimeout(() => {
            if (!statusError) {
                setSecurityData(accountSummary.security);
            }
            if (!activityError) {
                setActivityItems(recentSecurityActivity.map((activity) => ({
                    id: activity.id,
                    deviceLabel: `${activity.platform} - ${activity.browser}`,
                    locationLabel: activity.location,
                    date: activity.timestamp
                })));
            }
            setIsLoading(false);
        }, 600);
    };
    useEffect(() => {
        trackEvent('sec_view');
        loadData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const handleRetryStatus = () => {
        setStatusError(false);
        loadData();
    };
    const handleRetryActivity = () => {
        setActivityError(false);
        loadData();
    };
    const handleRecoverySubmit = async (email) => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 700));
            setSecurityData((prev) => prev
                ? {
                    ...prev,
                    recoveryEmail: email
                }
                : prev);
            trackEvent('sec_recovery_save', { status: 'success' });
            showToast('E-mail de recuperacao salvo.', 'success');
        }
        catch (error) {
            trackEvent('sec_recovery_save', { status: 'failure' });
            showToast('Nao foi possivel salvar o e-mail.', 'error');
            throw error;
        }
    };
    const handlePasswordSuccess = () => {
        trackEvent('sec_change_password_submit', { status: 'success' });
        showToast('Senha alterada.', 'success');
    };
    const handlePasswordError = (type) => {
        if (type === 'known') {
            showToast('Senha atual incorreta.', 'error');
            trackEvent('sec_change_password_submit', { status: 'failure', reason: 'current_password' });
            return;
        }
        showToast('Tente novamente.', 'error');
        trackEvent('sec_change_password_submit', { status: 'failure', reason: 'generic' });
    };
    const handleSessionConfirm = async () => {
        trackEvent('sec_signout_all', { action: 'confirm' });
        setConfirmDialogOpen(false);
        try {
            await new Promise((resolve) => setTimeout(resolve, 700));
            setSessionMessage('Sessoes encerradas.');
            showToast('Sessoes encerradas.', 'success');
            trackEvent('sec_signout_all', { status: 'success' });
        }
        catch (error) {
            showToast('Nao foi possivel encerrar as sessoes.', 'error');
            trackEvent('sec_signout_all', { status: 'failure' });
        }
    };
    const skeleton = useMemo(() => (_jsxs("div", { className: "flex flex-col gap-6", children: [_jsxs("div", { className: "rounded-3xl border border-neutral-200 bg-white p-6 shadow-card", children: [_jsx("div", { className: "mb-4 h-5 w-40 animate-pulse rounded bg-neutral-200" }), _jsx("div", { className: "mb-6 h-4 w-56 animate-pulse rounded bg-neutral-200" }), _jsxs("div", { className: "grid gap-3 md:grid-cols-12", children: [_jsx("div", { className: "md:col-span-12 h-14 animate-pulse rounded-2xl bg-neutral-200/70" }), _jsx("div", { className: "md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" }), _jsx("div", { className: "md:col-span-6 h-24 animate-pulse rounded-2xl bg-neutral-200/70" })] })] }), _jsxs("div", { className: "rounded-3xl border border-neutral-200 bg-white p-6 shadow-card", children: [_jsx("div", { className: "mb-4 h-5 w-44 animate-pulse rounded bg-neutral-200" }), _jsx("div", { className: "mb-6 h-4 w-60 animate-pulse rounded bg-neutral-200" }), _jsxs("div", { className: "grid gap-3 md:grid-cols-12", children: [_jsx("div", { className: "md:col-span-7 flex flex-col gap-3", children: [0, 1, 2].map((index) => (_jsx("div", { className: "h-11 animate-pulse rounded-xl bg-neutral-200/70" }, index))) }), _jsx("div", { className: "md:col-span-5 h-32 animate-pulse rounded-2xl bg-neutral-200/70" })] }), _jsx("div", { className: "mt-6 h-10 w-32 animate-pulse rounded-xl bg-neutral-200" })] }), _jsxs("div", { className: "rounded-3xl border border-neutral-200 bg-white p-6 shadow-card", children: [_jsx("div", { className: "mb-4 h-5 w-40 animate-pulse rounded bg-neutral-200" }), _jsx("div", { className: "mb-6 h-4 w-56 animate-pulse rounded bg-neutral-200" }), _jsx("div", { className: "grid gap-3 md:grid-cols-2", children: [0, 1, 2, 3].map((index) => (_jsx("div", { className: "h-20 animate-pulse rounded-2xl bg-neutral-200/70" }, index))) }), _jsx("div", { className: "mt-6 h-4 w-48 animate-pulse rounded bg-neutral-200" })] })] })), []);
    const toastClasses = toast?.tone === 'error'
        ? 'border-amber-200 bg-amber-50 text-amber-700'
        : 'border-green-200 bg-green-50 text-green-700';
    return (_jsxs("div", { className: "mx-auto flex w-full max-w-[72rem] flex-col gap-6", children: [_jsxs("header", { className: "flex flex-col gap-2", children: [_jsx("nav", { "aria-label": "Breadcrumb", className: "text-xs font-semibold text-neutral-400", children: "Conta > Seguranca" }), _jsxs("div", { children: [_jsx("h1", { className: "text-2xl font-semibold text-neutral-900", children: "Seguranca" }), _jsx("p", { className: "text-sm text-neutral-500", children: "Gerencie a protecao da sua conta." })] })] }), toast ? (_jsx("div", { className: `rounded-2xl border px-4 py-3 text-sm ${toastClasses}`, role: "status", "aria-live": "polite", children: toast.message })) : null, isLoading ? (skeleton) : (_jsxs("div", { className: "flex flex-col gap-6", children: [_jsx("div", { children: _jsx(SecurityStatusCard, { lastLoginAt: securityData?.lastLogin.at, lastLoginDevice: securityData?.lastLogin.device, lastLoginLocation: securityData?.lastLogin.location, recoveryEmail: securityData?.recoveryEmail, error: statusError ? 'Nao foi possivel carregar os dados.' : null, onRetry: statusError ? handleRetryStatus : undefined, onEditRecovery: () => setRecoveryModalOpen(true), onAddRecovery: () => setRecoveryModalOpen(true) }) }), _jsx("div", { children: _jsx(ChangePasswordForm, { onSuccess: handlePasswordSuccess, onError: handlePasswordError }) }), _jsx("div", { children: _jsx(RecentActivityList, { items: activityItems, error: activityError ? 'Nao foi possivel carregar os dados.' : null, infoMessage: sessionMessage, onRetry: activityError ? handleRetryActivity : undefined, onSeeAll: () => trackEvent('sec_activity_see_all'), onSignOutAll: () => {
                                setConfirmDialogOpen(true);
                                trackEvent('sec_signout_all', { action: 'prompt' });
                            } }) })] })), _jsx(RecoveryEmailModal, { open: recoveryModalOpen, initialEmail: securityData?.recoveryEmail, onClose: () => setRecoveryModalOpen(false), onSubmit: handleRecoverySubmit }), confirmDialogOpen ? (_jsx("div", { className: "fixed inset-0 z-50 flex items-stretch justify-center bg-neutral-900/50 px-0 sm:items-center sm:px-4", children: _jsxs("div", { className: "h-full w-full bg-white p-6 shadow-xl sm:h-auto sm:max-w-sm sm:rounded-2xl", role: "dialog", "aria-modal": "true", children: [_jsx("h2", { className: "text-lg font-semibold text-neutral-900", children: "Encerrar todas as sessoes?" }), _jsx("p", { className: "mt-2 text-sm text-neutral-600", children: "Voce saira de todos os dispositivos. Continuar?" }), _jsxs("div", { className: "mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3", children: [_jsx(Button, { type: "button", variant: "ghost", onClick: () => setConfirmDialogOpen(false), fullWidth: true, className: "sm:w-auto", children: "Cancelar" }), _jsx(Button, { type: "button", variant: "outline-danger", onClick: handleSessionConfirm, fullWidth: true, className: "sm:w-auto", children: "Encerrar sessoes" })] })] }) })) : null] }));
};
export default SecurityPage;
