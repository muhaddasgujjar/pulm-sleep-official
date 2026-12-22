"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PRACTICE } from "@/lib/site";

/**
 * "Pay a bill" in the footer. The online payment portal is not available, so instead of linking out
 * this opens a pop-up over the page with the billing phone number.
 *
 * The dialog is portaled to <body> so the desktop canvas zoom and the footer's overflow do not touch it.
 * Native <dialog> gives Esc to close, focus kept inside, and focus returned to the button.
 */
export function PayBillButton({ style }: { style?: React.CSSProperties }) {
  const [mounted, setMounted] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => setMounted(true), []);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" className="fl fi bill-trigger" style={style} onClick={open} aria-haspopup="dialog">
        Pay a bill →
      </button>
      {mounted &&
        createPortal(
          <dialog
            ref={dialogRef}
            className="bill-dialog"
            aria-labelledby="bill-title"
            aria-describedby="bill-desc"
            onClick={(e) => {
              // a click on the backdrop lands on the <dialog> itself
              if (e.target === e.currentTarget) close();
            }}
          >
            <div className="bill-card">
              <button type="button" className="bill-x" onClick={close} aria-label="Close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <span className="bill-ic" aria-hidden="true">
                <span className="bill-ring" />
                <span className="bill-ring bill-ring-2" />
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
                  <path d="M9 8h6M9 12h6M9 16h3" />
                </svg>
              </span>

              <p className="bill-eb">Billing</p>
              <h2 id="bill-title" className="bill-h">Questions about your bill?</h2>
              <p id="bill-desc" className="bill-p">
                For billing queries, please contact our billing team. They can help with statements, balances and payments.
              </p>

              <a className="bill-call" href={PRACTICE.billingHref}>
                <span className="bill-call-ic" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                </span>
                <span className="bill-call-txt">
                  <small>Call billing</small>
                  <b>{PRACTICE.billingPhone}</b>
                </span>
              </a>

              <button type="button" className="bill-done" onClick={close}>
                Close
              </button>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
