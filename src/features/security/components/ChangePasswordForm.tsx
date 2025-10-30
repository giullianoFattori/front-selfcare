import classNames from 'classnames';
import { useMemo, useState } from 'react';

import Button from '@components/common/Button';
import InfoCard from '@components/common/InfoCard';
import StatusBadge from '@components/common/StatusBadge';

interface ChangePasswordFormProps {
  onSuccess?: () => void;
  onError?: (type: 'known' | 'generic') => void;
}

interface PasswordErrors {
  current?: string;
  next?: string;
  confirm?: string;
  generic?: string;
}

const inputStyles =
  'h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-neutral-900 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300';

const formId = 'change-password-form';

const strengthLabel = (
  value: string
): { label: string; tone: Parameters<typeof StatusBadge>[0]['tone'] } => {
  if (!value) {
    return { label: 'indefinida', tone: 'warning' };
  }

  const lengthOK = value.length >= 8;
  const hasNumber = /\d/.test(value);
  const hasUppercase = /[A-Z]/.test(value);

  if (!lengthOK) {
    return { label: 'fraca', tone: 'warning' };
  }

  if (hasNumber && hasUppercase) {
    return { label: 'forte', tone: 'success' };
  }

  return { label: 'ok', tone: 'info' };
};

const ChangePasswordForm = ({ onSuccess, onError }: ChangePasswordFormProps): JSX.Element => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const newPasswordRules = useMemo(
    () => [
      { id: 'length', label: 'Min. 8 caracteres', satisfied: newPassword.length >= 8 },
      { id: 'number', label: 'Ao menos 1 numero', satisfied: /\d/.test(newPassword) },
      { id: 'uppercase', label: 'Ao menos 1 letra maiuscula', satisfied: /[A-Z]/.test(newPassword) }
    ],
    [newPassword]
  );

  const matchesConfirmation = confirmPassword !== '' && confirmPassword === newPassword;
  const strength = strengthLabel(newPassword);
  const requirementsSatisfied = newPasswordRules.every((rule) => rule.satisfied);

  const validateForm = (): boolean => {
    const nextErrors: PasswordErrors = {};

    if (!currentPassword) {
      nextErrors.current = 'Informe sua senha atual.';
    }

    if (!newPassword) {
      nextErrors.next = 'Informe uma nova senha.';
    } else if (!requirementsSatisfied) {
      nextErrors.next = 'A senha precisa atender aos requisitos minimos.';
    }

    if (!confirmPassword) {
      nextErrors.confirm = 'Confirme a nova senha.';
    } else if (!matchesConfirmation) {
      nextErrors.confirm = 'As senhas nao coincidem.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setErrors((prev) => ({ ...prev, generic: undefined }));

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      if (currentPassword.trim().toLowerCase() === 'incorreta') {
        setErrors((prev) => ({ ...prev, current: 'Senha atual incorreta.' }));
        onError?.('known');
        return;
      }

      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onSuccess?.();
    } catch (error) {
      setErrors((prev) => ({ ...prev, generic: 'Tente novamente.' }));
      onError?.('generic');
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit =
    currentPassword && newPassword && confirmPassword && requirementsSatisfied && !isSubmitting;

  const currentErrorId = errors.current ? 'password-current-error' : undefined;
  const newErrorId = errors.next ? 'password-new-error' : undefined;
  const confirmErrorId = errors.confirm ? 'password-confirm-error' : undefined;
  const helperId = 'password-helper';

  return (
    <InfoCard
      title="Trocar senha"
      description="Atualize a senha periodicamente para manter-se protegido."
      bodyClassName="grid gap-6 text-sm text-neutral-600 md:grid-cols-12"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button
            type="submit"
            form={formId}
            disabled={!canSubmit}
            fullWidth
            className="sm:w-auto"
          >
            {isSubmitting ? 'Salvando...' : 'Salvar nova senha'}
          </Button>
        </div>
      }
    >
      <form id={formId} className="contents" onSubmit={handleSubmit} noValidate>
        <div className="md:col-span-7">
          <div className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4">
            <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
              <span>Senha atual</span>
              <input
                type="password"
                className={inputStyles}
                value={currentPassword}
                onChange={(event) => setCurrentPassword(event.target.value)}
                aria-invalid={Boolean(errors.current)}
                aria-describedby={currentErrorId}
                required
              />
              {errors.current ? (
                <span id={currentErrorId} className="text-xs text-amber-600" role="status" aria-live="polite">
                  {errors.current}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
              <span>Nova senha</span>
              <input
                type="password"
                className={inputStyles}
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                aria-invalid={Boolean(errors.next)}
                aria-describedby={[helperId, newErrorId].filter(Boolean).join(' ') || undefined}
                required
              />
              {errors.next ? (
                <span id={newErrorId} className="text-xs text-amber-600" role="status" aria-live="polite">
                  {errors.next}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
              <span>Confirmar nova senha</span>
              <input
                type="password"
                className={inputStyles}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                aria-invalid={Boolean(errors.confirm)}
                aria-describedby={confirmErrorId}
                required
              />
              {errors.confirm ? (
                <span id={confirmErrorId} className="text-xs text-amber-600" role="status" aria-live="polite">
                  {errors.confirm}
                </span>
              ) : null}
            </label>
          </div>
        </div>

        <div
          id={helperId}
          className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 md:col-span-5"
        >
          <div className="flex items-center gap-2 text-sm text-neutral-600">
            <StatusBadge tone={strength.tone}>{`Forca ${strength.label}`}</StatusBadge>
            <span>Min. 8 caracteres, 1 numero e 1 maiuscula.</span>
          </div>
          <ul className="space-y-2 text-sm">
            {newPasswordRules.map((rule) => (
              <li
                key={rule.id}
                className={classNames(
                  'flex items-center gap-2',
                  rule.satisfied ? 'text-green-600' : 'text-neutral-500'
                )}
              >
                <span
                  className={classNames(
                    'h-2.5 w-2.5 rounded-full',
                    rule.satisfied ? 'bg-green-500' : 'bg-neutral-300'
                  )}
                  aria-hidden="true"
                />
                <span>{rule.label}</span>
              </li>
            ))}
            <li
              className={classNames(
                'flex items-center gap-2',
                matchesConfirmation ? 'text-green-600' : 'text-neutral-500'
              )}
            >
              <span
                className={classNames(
                  'h-2.5 w-2.5 rounded-full',
                  matchesConfirmation ? 'bg-green-500' : 'bg-neutral-300'
                )}
                aria-hidden="true"
              />
              <span>Confirmacao corresponde a nova senha</span>
            </li>
          </ul>
        </div>

        {errors.generic ? (
          <div
            className="md:col-span-12 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700"
            role="status"
            aria-live="polite"
          >
            {errors.generic}
          </div>
        ) : null}
      </form>
    </InfoCard>
  );
};

export default ChangePasswordForm;
