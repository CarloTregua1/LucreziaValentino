"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import {
  markConversationRead,
  sendCustomerMessage,
} from "@/lib/actions/messages";
import type { MessageDoc } from "@/types";
import { COLLECTIONS } from "@/lib/constants";
import { MESSAGE_DRAFT_KEY, MESSAGE_PERCORSI_KEY } from "@/lib/message-draft";
import { ConsentCheckbox, PrivacyAck } from "@/components/shared/consent-checkbox";

interface Props {
  userId: string;
  initialMessages: MessageDoc[];
}

export function CustomerThread({ userId, initialMessages }: Props) {
  const [messages, setMessages] = useState<MessageDoc[]>(initialMessages);
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  // First contact only: the unticked «presa visione» box. `percorsi` switches
  // to the wording naming both notices when the draft came from the colloquio.
  const [privacyAck, setPrivacyAck] = useState(false);
  const [privacyError, setPrivacyError] = useState<string | null>(null);
  const [percorsi, setPercorsi] = useState(false);
  const firstContact = messages.length === 0;
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Pick up a draft left by another page (the calcolatore), once.
  useEffect(() => {
    try {
      const draft = sessionStorage.getItem(MESSAGE_DRAFT_KEY);
      const fromPercorsi = sessionStorage.getItem(MESSAGE_PERCORSI_KEY) === "1";
      sessionStorage.removeItem(MESSAGE_PERCORSI_KEY);
      if (!draft) return;
      sessionStorage.removeItem(MESSAGE_DRAFT_KEY);
      setPercorsi(fromPercorsi);
      setContent(draft.slice(0, 2000));
      textareaRef.current?.focus();
    } catch {
      // Storage blocked — nothing to restore.
    }
  }, []);

  // Live subscription — silently falls back to initial messages if rules deny.
  useEffect(() => {
    const messagesRef = collection(
      doc(collection(db, COLLECTIONS.CONVERSATIONS), userId),
      COLLECTIONS.MESSAGES,
    );
    const q = query(messagesRef, orderBy("createdAt", "asc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setMessages(snap.docs.map((d) => d.data() as MessageDoc));
      },
      (err) => {
        console.warn("Live message subscription denied:", err.message);
      },
    );
    return unsub;
  }, [userId]);

  // Mark as read whenever new messages arrive.
  useEffect(() => {
    if (messages.length > 0) {
      void markConversationRead("customer");
    }
  }, [messages.length]);

  // Auto-scroll to newest.
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const trimmed = content.trim();
    if (!trimmed) return;
    if (firstContact && !privacyAck) {
      setPrivacyError("Per inviare il messaggio conferma di aver preso visione dell’informativa.");
      return;
    }
    setContent("");
    startTransition(async () => {
      const result = await sendCustomerMessage(trimmed, privacyAck);
      if (!result.ok) {
        setError(result.error);
        setContent(trimmed);
        textareaRef.current?.focus();
      }
    });
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  }

  return (
    <div className="mt-10">
      <div className="flex max-h-[60vh] min-h-[420px] flex-col overflow-hidden border border-[var(--color-border)]">
        <div className="flex-1 overflow-y-auto bg-[var(--color-card-subtle)] p-6 sm:p-8">
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center">
              <div
                aria-hidden
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-background)] font-serif text-2xl text-[var(--color-accent)]"
              >
                ✉
              </div>
              <p className="mt-6 font-serif text-2xl text-[var(--color-foreground)]">
                Parliamo delle tue esigenze
              </p>
              <p className="mt-3 max-w-sm text-sm text-[var(--color-foreground-soft)]">
                Scrivi il tuo messaggio indicando l&apos;argomento di interesse.
                Ogni comunicazione viene gestita personalmente e nel pieno
                rispetto della riservatezza.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {messages.map((m) => (
                <li
                  key={m.id}
                  className={`flex ${
                    m.senderRole === "customer"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[82%] ${
                      m.senderRole === "customer"
                        ? "bg-[var(--color-foreground)] text-[var(--color-background)]"
                        : "border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)]"
                    } px-5 py-4`}
                  >
                    {m.senderRole === "admin" && (
                      <p className="mb-1 text-xs serif-italic text-[var(--color-accent)]">
                        Lucrezia
                      </p>
                    )}
                    <p className="whitespace-pre-wrap text-sm leading-relaxed">
                      {m.content}
                    </p>
                    <p
                      className={`mt-2 text-[10px] uppercase tracking-widest ${
                        m.senderRole === "customer"
                          ? "text-[var(--color-muted-light)]"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {formatTime(m.createdAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Scrivi a Lucrezia…"
          rows={3}
          maxLength={2000}
          className="w-full resize-none border border-[var(--color-border)] bg-[var(--color-background)] px-4 py-3 text-sm leading-relaxed text-[var(--color-foreground)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-foreground)] focus:outline-none"
        />
        {error && (
          <p className="mt-2 text-sm text-[var(--color-error)]">{error}</p>
        )}
        {firstContact ? (
          <div className="mt-3">
            <ConsentCheckbox
              checked={privacyAck}
              onChange={(v) => {
                setPrivacyAck(v);
                if (v) setPrivacyError(null);
              }}
              error={privacyError}
            >
              <PrivacyAck percorsi={percorsi} />
            </ConsentCheckbox>
          </div>
        ) : null}
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs uppercase tracking-widest text-[var(--color-muted)]">
            {content.length}/2000 · ⌘ + Invio per inviare
          </p>
          <button
            type="submit"
            disabled={pending || !content.trim()}
            className="bg-[var(--color-foreground)] px-8 py-3 text-sm tracking-wide text-[var(--color-background)] transition-colors hover:bg-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pending ? "Invio…" : "Invia"}
          </button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--color-muted)]">
          I messaggi sono trattati per rispondere alla tua richiesta, come descritto
          nell&apos;
          <a href="/privacy" target="_blank" className="underline underline-offset-4">
            Informativa sul trattamento dei dati personali
          </a>
          . Ti chiedo di non inserire dati non necessari alla richiesta.
        </p>
      </form>
    </div>
  );
}

function formatTime(iso: string): string {
  try {
    const d = new Date(iso);
    const today = new Date();
    const sameDay = d.toDateString() === today.toDateString();
    return new Intl.DateTimeFormat("it-IT", {
      ...(sameDay
        ? {}
        : { day: "2-digit", month: "short" }),
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return "";
  }
}
