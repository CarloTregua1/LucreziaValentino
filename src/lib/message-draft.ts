/**
 * sessionStorage key for a message drafted elsewhere on the site (today, the
 * calcolatore's "Richiedi una consulenza"). The customer thread picks
 * it up once and clears it. Session storage rather than a query string so the
 * draft survives the login/registration detour unauthenticated visitors take.
 */
export const MESSAGE_DRAFT_KEY = "lv:bozza-messaggio";

/**
 * Set next to the draft when it comes from the percorsi familiari page (the
 * colloquio booking), so the first-message checkbox shows the percorsi
 * wording, naming both privacy notices. Cleared with the draft.
 */
export const MESSAGE_PERCORSI_KEY = "lv:bozza-percorsi";
