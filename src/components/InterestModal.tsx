'use client';

import {
  createContext,
  FormEvent,
  ReactNode,
  useContext,
  useId,
  useRef,
} from 'react';
import { COORDINATOR_CONTACT } from '@/data/brochure';

const InterestModalContext = createContext<(() => void) | null>(null);

export function InterestModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const nameId = useId();
  const emailId = useId();
  const roleId = useId();
  const orgId = useId();

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close('cancel');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = (data.get('participantName') ?? '').toString().trim();
    const role = (data.get('participantRole') ?? '').toString().trim();
    const org = (data.get('participantOrg') ?? '').toString().trim();
    const email = (data.get('participantEmail') ?? '').toString().trim();

    const subject = encodeURIComponent('GEN-TWIN STTP - Registration Interest & Updates');
    const body = encodeURIComponent(
      `Dear ${COORDINATOR_CONTACT.name},\n\n` +
        `I would like to express my interest in attending the Six-Day STTP on "GEN-TWIN: Generative AI and Digital Twin Innovations for Intelligent Digital Transformation" at Sri Sairam Engineering College.\n\n` +
        `Participant Details:\n` +
        `- Name: ${name}\n` +
        `- Category / Designation: ${role}\n` +
        `- Institution / Organization: ${org}\n` +
        `- Email: ${email}\n\n` +
        `Kindly share the registration link for the programme scheduled from 7th June to 12th June 2027 once available.\n\n` +
        `Thank you.`
    );

    dialogRef.current?.close('submitted');
    window.location.href = `mailto:${COORDINATOR_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <InterestModalContext.Provider value={openModal}>
      {children}

      <dialog
        ref={dialogRef}
        className="notify-dialog"
        aria-labelledby={titleId}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="dialog-inner">
          <div className="dialog-header">
            <h2 id={titleId}>Register Interest &mdash; GEN-TWIN STTP</h2>
            <button
              type="button"
              className="dialog-close"
              aria-label="Close dialog"
              onClick={closeModal}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <p className="dialog-desc">
            Scheduled from <strong>7th June to 12th June 2027</strong>. The official registration
            link will be shared shortly. Submit your details below to compose a pre-filled
            expression of interest directly to Coordinator{' '}
            <strong>{COORDINATOR_CONTACT.name}</strong>.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor={nameId}>Full Name</label>
              <input
                id={nameId}
                name="participantName"
                type="text"
                autoComplete="name"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor={emailId}>Email Address</label>
              <input
                id={emailId}
                name="participantEmail"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor={roleId}>Participant Category</label>
              <select id={roleId} name="participantRole" required defaultValue="Faculty Member">
                <option value="Faculty Member">Faculty Member</option>
                <option value="Research Scholar">Research Scholar</option>
                <option value="Postgraduate Student">Postgraduate Student</option>
                <option value="Industry Professional / Engineer">
                  Industry Professional / Engineer
                </option>
                <option value="Researcher">Researcher</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor={orgId}>Institution / Organization</label>
              <input
                id={orgId}
                name="participantOrg"
                type="text"
                autoComplete="organization"
                required
              />
            </div>

            <div className="dialog-actions">
              <button
                type="button"
                className="btn btn-outline-light"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Compose Inquiry Email
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </InterestModalContext.Provider>
  );
}

export function RegisterInterestButton({
  label = 'Register Interest',
  showBellIcon = false,
}: {
  label?: string;
  showBellIcon?: boolean;
}) {
  const openModal = useContext(InterestModalContext);

  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={() => openModal?.()}
    >
      {showBellIcon && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0" />
        </svg>
      )}
      <span>{label}</span>
    </button>
  );
}
