import { useEffect, useState } from 'react';

import Button from '@components/common/Button';

interface RecoveryEmailModalProps {
  open: boolean;
  initialEmail?: string | null;
  onClose: () => void;
  onSubmit: (email: string) => Promise<void> | void;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RecoveryEmailModal = ({
  open,
  initialEmail,
  onClose,
  onSubmit
}: RecoveryEmailModalProps): JSX.Element | null => {
  const [email, setEmail] = useState(initialEmail ?? '');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent): void => {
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

  const handleClose = (): void => {
    setEmail(initialEmail ?? '');
    setError(null);
    onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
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
    } catch (submissionError) {
      setError('Nao foi possivel atualizar agora. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorId = error ? 'recovery-email-error' : undefined;

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-neutral-900/40 px-0 sm:items-center sm:px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recovery-modal-title"
        aria-describedby="recovery-modal-description"
        className="h-full w-full overflow-auto bg-white px-6 py-6 shadow-2xl sm:h-auto sm:max-h-[90vh] sm:max-w-md sm:rounded-2xl sm:px-6"
      >
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div>
            <h2 id="recovery-modal-title" className="text-lg font-semibold text-neutral-900">
              Atualizar e-mail de recuperacao
            </h2>
            <p id="recovery-modal-description" className="text-sm text-neutral-500">
              Gerencie o contato usado para desbloquear sua conta e receber alertas.
            </p>
          </div>

          <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
            E-mail de recuperacao
            <input
              type="email"
              className="rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={errorId}
              required
            />
            {error ? (
              <span id={errorId} className="text-xs text-amber-600" role="status" aria-live="polite">
                {error}
              </span>
            ) : null}
          </label>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end sm:gap-3">
            <Button type="button" variant="ghost" onClick={handleClose} fullWidth className="sm:w-auto">
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              fullWidth
              className="sm:w-auto"
            >
              {isSubmitting ? 'Enviando...' : 'Salvar e enviar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecoveryEmailModal;
