import { useEffect, useId, useRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { Button } from '../Button';
import styles from './Modal.module.scss';

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}

export function Modal({ open, title, onClose, children, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open === open) return;

    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={clsx(styles.root, className)}
      aria-labelledby={titleId}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <header className={styles.header}>
        <h2 id={titleId}>{title}</h2>
        <Button variant="secondary" size="sm" aria-label="Закрыть окно" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </Button>
      </header>
      {children}
    </dialog>
  );
}
