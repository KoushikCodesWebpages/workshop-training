'use client';

import { useState } from 'react';
import { COORDINATOR_CONTACT } from '@/data/brochure';

export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COORDINATOR_CONTACT.email);
      setCopied(true);
      setAnnouncement('Coordinator email address copied to clipboard.');
      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setAnnouncement(`Coordinator email: ${COORDINATOR_CONTACT.email}`);
    }
  };

  return (
    <>
      <button type="button" className="btn btn-secondary" onClick={handleCopy}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span>{copied ? 'Email Copied!' : 'Copy Coordinator Email'}</span>
      </button>
      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>
    </>
  );
}
