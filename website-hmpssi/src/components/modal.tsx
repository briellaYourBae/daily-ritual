import { useEffect, useRef, type ReactNode } from 'react';

interface DetailModalProps {
    title: string;
    children: ReactNode;
    onClose: () => void;
}

export function DetailModal({ title, children, onClose }: DetailModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) {
            return;
        }

        const handleClose = (): void => onClose();
        dialog.addEventListener('close', handleClose);
        dialog.showModal();
        return () => {
            dialog.removeEventListener('close', handleClose);
            if (dialog.open) {
                dialog.close();
            }
        };
    }, [onClose]);

    return (
        <dialog
            ref={dialogRef}
            className="detail-modal"
            aria-label={title}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    dialogRef.current?.close();
                }
            }}
        >
            {children}
            <button className="btn" type="button" onClick={() => dialogRef.current?.close()}>Tutup</button>
        </dialog>
    );
}
