import { useState, useEffect, useRef } from "react";
import { FaTimes, FaEnvelope, FaGoogle, FaCopy } from "react-icons/fa";

function formatExpiry(expiresAt) {
  const date = new Date(expiresAt);
  if (!expiresAt || isNaN(date.getTime())) return "";
  return date.toLocaleString(undefined, {
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  });
}

// forwarded: the person sending is not the letter's writer
function buildEmail({ letter, shareUrl, forwarded }) {
  const { senderName = "", receiverName = "", expiresAt } = letter || {};
  const expiry = formatExpiry(expiresAt);
  const expiryLine = expiry
    ? `\n\nThe link works until ${expiry}, so please open it before then.`
    : "";

  if (forwarded) {
    return {
      subject: `A letter from ${senderName}`,
      body: `Here is a letter from ${senderName} to ${receiverName}:\n${shareUrl}${expiryLine}`,
    };
  }

  return {
    subject: `${receiverName}, I wrote you a letter`,
    body: `Dear ${receiverName},\n\nI wrote you a letter. You can read it here:\n${shareUrl}${expiryLine}\n\n${senderName}`,
  };
}

const primaryButton =
  "w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#4A0B0F] via-[#751015] to-[#4A0B0F] text-[#F0E0D0] border border-[#C5A059]/40 font-display text-sm tracking-wider font-semibold shadow-md shadow-[#4A0B0F]/20 hover:scale-[1.02] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C5A059]";
const secondaryButton =
  "w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FAF4EE] hover:bg-[#E8D9C9] text-[#603820] border border-[#603820]/30 font-display text-sm tracking-wider font-semibold transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#603820]";

function EmailShareModalContent({ onClose, letter, shareUrl, forwarded }) {
  const [copyStatus, setCopyStatus] = useState("");
  const firstOptionRef = useRef(null);

  useEffect(() => {
    firstOptionRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const { subject, body } = buildEmail({ letter, shareUrl, forwarded });
  const mailAppUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, "\r\n"))}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  // On phones the mail app link already opens Gmail or whichever app they use
  const isPhone = window.matchMedia("(pointer: coarse)").matches;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(body);
      setCopyStatus("Copied. Paste it into any email.");
    } catch {
      setCopyStatus("Your browser blocked copying. Please use another option.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs print:hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="email-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-3xl bg-[#FAF4EE] border border-[#C5A059]/40 shadow-2xl p-6 sm:p-8 text-[#0B0908]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-2 text-[#603820]/60 hover:text-[#751015] transition cursor-pointer"
        >
          <FaTimes className="text-base" />
        </button>

        <div className="text-center mb-6 px-4">
          <h2
            id="email-modal-title"
            className="font-display text-2xl font-bold text-[#0B0908]"
          >
            Send from your email
          </h2>
          <p className="font-serif text-lg leading-snug text-[#603820] mt-2">
            We&apos;ll write the message and add the letter link. You choose who
            it goes to and press send.
          </p>
        </div>

        <div className="space-y-3">
          {!isPhone && (
            <a
              ref={firstOptionRef}
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              <FaGoogle /> Open Gmail
            </a>
          )}
          <a
            ref={isPhone ? firstOptionRef : null}
            href={mailAppUrl}
            className={isPhone ? primaryButton : secondaryButton}
          >
            <FaEnvelope /> Open my email app
          </a>
          <button type="button" onClick={handleCopy} className={secondaryButton}>
            <FaCopy /> Copy the message
          </button>
        </div>

        <p
          role="status"
          className="mt-4 min-h-6 text-center font-serif text-base font-semibold text-[#751015]"
        >
          {copyStatus}
        </p>
      </div>
    </div>
  );
}

function EmailShareModal({ isOpen, ...props }) {
  if (!isOpen || !props.shareUrl) return null;

  return <EmailShareModalContent {...props} />;
}

export default EmailShareModal;
