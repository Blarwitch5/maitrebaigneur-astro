import { useState, useEffect, useCallback, useRef } from 'react';

import './SubmissionStatusModal.scss';
import { useFormText } from '../FormText.tsx';

import iconSuccess from '../../../assets/images/icons/fun.svg';
import iconError from '../../../assets/images/icons/error.svg';

interface SubmissionStatusModalProps {
  isSuccess: boolean;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SubmissionStatusModal: React.FC<SubmissionStatusModalProps> = ({ isSuccess, onClose }) => {
  const { t } = useFormText();
  const [isVisible, setIsVisible] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    setIsVisible(true);
    closeBtnRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    };
  }, []);

  const handleFocusTrap = useCallback((e: KeyboardEvent) => {
    if (e.key !== 'Tab') return;
    const focusable = Array.from(
      modalContentRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }, []);

  const handleEscapeKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleEscapeKey);
    window.addEventListener('keydown', handleFocusTrap);
    return () => {
      window.removeEventListener('keydown', handleEscapeKey);
      window.removeEventListener('keydown', handleFocusTrap);
    };
  }, [handleEscapeKey, handleFocusTrap]);

  const handleOutsideClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const headingId = isSuccess ? 'modal-success-title' : 'modal-error-title';

  return (
    <div
      className={`submission-status-modal ${isVisible ? 'visible' : ''} ${isSuccess ? 'success' : 'error'}`}
      onClick={handleOutsideClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
    >
      <div className="submission-status-modal-overlay" aria-hidden="true" />
      <div className="submission-status-modal-content" ref={modalContentRef}>
        <button type="button" onClick={onClose} className="btn-back" ref={closeBtnRef}>
          {t.modalBack}
        </button>
        {isSuccess ? (
          <>
            <img src={iconSuccess.src} width="128" height="128" alt={t.successAlt} />
            <h2 id={headingId}>{t.successTitle}</h2>
            <p>{t.successText}</p>
          </>
        ) : (
          <>
            <img src={iconError.src} width="128" height="128" alt={t.errorAlt} />
            <h2 id={headingId}>{t.errorTitle}</h2>
            <p>
              {t.errorText}{' '}
              <a href="mailto:contact@maitrebaigneur.com">{t.errorLink}</a>.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default SubmissionStatusModal;
