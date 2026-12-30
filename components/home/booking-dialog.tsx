'use client';

import { useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { CALENDLY } from './site';
import styles from './booking-dialog.module.css';

/** Calendly scheduling inside the page, so booking never sends the visitor away. */
export function BookingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  // Radix only returns focus to its own Trigger, and this dialog is opened from several places.
  const opener = useRef<HTMLElement | null>(null);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay}>
          <Dialog.Content
            className={styles.panel}
            onOpenAutoFocus={() => {
              opener.current = document.activeElement as HTMLElement | null;
            }}
            onCloseAutoFocus={() => opener.current?.focus({ preventScroll: true })}
          >
            <Dialog.Close className={styles.close}>Close</Dialog.Close>
            <Dialog.Title className={styles.title}>Pick a time that suits you.</Dialog.Title>
            <Dialog.Description className="sr-only">Choose a slot in Raif Mondal&apos;s calendar.</Dialog.Description>
            {open && (
              <div className={styles.frame}>
                <iframe
                  src={`${CALENDLY}?embed_type=Inline&embed_domain=${window.location.hostname}&hide_gdpr_banner=1&background_color=ffffff&text_color=101010&primary_color=101010`}
                  title="Raif Mondal's booking calendar"
                />
              </div>
            )}
            <a href={CALENDLY} target="_blank" rel="noopener" className={styles.fallback}>
              Calendar not loading? Open it in a new tab
            </a>
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
