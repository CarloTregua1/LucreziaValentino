import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LegalPage, type LegalSection } from "../_components/legal-page";
import { LEGAL_UPDATED_AT } from "@/lib/legal/dates";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sul trattamento dei dati personali ai sensi degli articoli 13 e 14 del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003.",
  robots: { index: true, follow: true },
};

// The text is Lucrezia's "Informativa sul trattamento dei dati personali"
// (December 2026), sections 1–19, kept word for word. The controller's
// details are part of that text, so they are written here rather than read
// from the admin settings like the other legal pages.
const EMAIL = "s.lucreziavalentino@gmail.com";
const PHONE = "+39 350 850 2846";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Table({ head, rows }: { head: [string, string]; rows: Array<[string, string]> }) {
  return (
    <div className="legal-table">
      <table>
        <thead>
          <tr>
            <th scope="col">{head[0]}</th>
            <th scope="col">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FINALITA: Array<[string, string]> = [
  [
    "Rispondere a richieste di informazioni e preventivi",
    "Art. 6.1.b GDPR – misure precontrattuali richieste dall’interessato.",
  ],
  [
    "Gestire registrazione, area riservata, appuntamenti e colloqui",
    "Art. 6.1.b – misure precontrattuali o esecuzione del contratto.",
  ],
  [
    "Erogare servizi professionali, educativi e formativi richiesti",
    "Art. 6.1.b – esecuzione del contratto con l’interessato.",
  ],
  ["Gestire acquisti, ordini e pagamenti", "Art. 6.1.b – esecuzione del contratto."],
  ["Adempiere agli obblighi fiscali, amministrativi e contabili", "Art. 6.1.c – obbligo legale."],
  [
    "Gestire voucher acquistati a favore di terzi",
    "Art. 6.1.f – legittimo interesse alla predisposizione e fruizione del regalo, previa valutazione di bilanciamento.",
  ],
  [
    "Garantire la sicurezza dei sistemi e prevenire abusi",
    "Art. 6.1.f – legittimo interesse alla sicurezza.",
  ],
  [
    "Gestire controversie e tutelare i diritti del titolare",
    "Art. 6.1.f – legittimo interesse alla tutela dei diritti.",
  ],
];

const CONSERVAZIONE: Array<[string, string]> = [
  [
    "Account",
    "Durata dell’iscrizione ed eventuale gestione delle contestazioni, fino a 12 mesi dalla cancellazione.",
  ],
  ["Messaggi e richieste", "24 mesi dall’ultimo contatto."],
  ["Fatture e documentazione contabile", "10 anni, salvo ulteriori obblighi di legge."],
  [
    "Documentazione dei servizi professionali",
    "Durata della prestazione e tempo necessario agli adempimenti connessi.",
  ],
  [
    "Documentazione dei percorsi familiari",
    "Durata del percorso e delle verifiche, più il tempo necessario alla restituzione dei materiali e alla gestione delle richieste residue.",
  ],
  ["Voucher", "Periodo necessario all’utilizzo, scadenza e gestione amministrativa."],
  [
    "Dati tecnici",
    "Tempo necessario alla sicurezza e al funzionamento dei sistemi, secondo le configurazioni dei fornitori.",
  ],
];

const SECTIONS: LegalSection[] = [
  {
    id: "titolare",
    title: "Titolare del trattamento",
    body: (
      <>
        <p>
          Il titolare del trattamento dei dati personali è Salvatrice Lucrezia Valentino,
          educatrice finanziaria, formatrice, consulente del credito e microcredito, orientatrice
          e progettista formativa.
        </p>
        <ul>
          <li>
            Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>
            Telefono: <a href="tel:+393508502846">{PHONE}</a>
          </li>
          <li>
            Sito web: <Link href="/">www.lucreziavalentino.com</Link>
          </li>
        </ul>
        <p>
          Operatività: Catania e Milano, con attività in presenza e online su tutto il territorio
          nazionale. Per informazioni sul trattamento e per esercitare i propri diritti è
          possibile contattare direttamente il titolare. Non è stato nominato un Responsabile
          della protezione dei dati (DPO), non ricorrendo, allo stato attuale, i presupposti di
          obbligatorietà.
        </p>
      </>
    ),
  },
  {
    id: "ambito",
    title: "Ambito di applicazione",
    body: (
      <>
        <p>
          L’informativa riguarda la navigazione e l’utilizzo del sito, la registrazione e
          l’accesso all’area riservata, le richieste di informazioni e la prenotazione di
          appuntamenti, nonché:
        </p>
        <ul>
          <li>
            Educazione finanziaria individuale e familiare; consulenza e orientamento in materia
            di credito e microcredito.
          </li>
          <li>
            Attività in ambito fiscale e previdenziale; formazione professionale e aziendale;
            orientamento professionale e formativo.
          </li>
          <li>
            Acquisto di corsi, ebook, guide, materiali digitali e voucher regalo; servizi
            professionali online e in presenza.
          </li>
        </ul>
        <p>
          Qualora specifiche prestazioni comportino trattamenti ulteriori, agli interessati
          saranno fornite apposite informative integrative.
        </p>
      </>
    ),
  },
  {
    id: "dati",
    title: "Tipologie e origine dei dati personali trattati",
    body: (
      <>
        <h3>Dati identificativi e di contatto</h3>
        <p>
          Nome, cognome, indirizzo email, numero di telefono, codice fiscale, partita IVA,
          indirizzo e informazioni necessarie alla gestione amministrativa e fiscale.
        </p>
        <h3>Dati relativi all’area riservata</h3>
        <p>
          Informazioni fornite durante la registrazione, identificativi dell’account, dati di
          autenticazione, messaggi, richieste e informazioni relative ai servizi acquistati. La
          gestione delle credenziali è affidata al servizio di autenticazione Google Firebase.
        </p>
        <h3>Dati professionali, formativi ed economici</h3>
        <p>
          Informazioni relative alle esperienze professionali, alle competenze, alle esigenze
          formative, alla situazione lavorativa, economica, finanziaria e patrimoniale,
          limitatamente a quanto necessario allo svolgimento del servizio richiesto.
        </p>
        <h3>Dati relativi agli acquisti e ai voucher regalo</h3>
        <p>
          Informazioni riguardanti ordini, prodotti e servizi acquistati, importi, stato e
          identificativi delle transazioni, dati necessari agli adempimenti contabili e fiscali.
          Per i voucher: nominativi dell’acquirente e dei beneficiari, eventuale dedica e
          informazioni necessarie alla gestione del buono. I dati dei beneficiari provengono
          dalla persona che effettua l’acquisto.
        </p>
        <h3>Dati di navigazione</h3>
        <p>
          Indirizzo IP, tipologia di browser, sistema operativo, informazioni tecniche di accesso
          e registri informatici necessari al funzionamento e alla sicurezza del sito.
        </p>
        <h3>Categorie particolari di dati</h3>
        <p>
          Il trattamento delle categorie particolari previste dall’articolo 9 GDPR avviene
          esclusivamente quando necessario, in presenza delle condizioni di liceità previste e
          fornendo specifiche informazioni agli interessati. Gli utenti sono invitati a non
          trasmettere dati personali non pertinenti alle prestazioni richieste.
        </p>
        <p>
          Salvo quanto indicato per i voucher e i dati acquisiti dai sistemi tecnici o dai
          fornitori di pagamento, le informazioni sono raccolte direttamente presso gli
          interessati.
        </p>
      </>
    ),
  },
  {
    id: "finalita",
    title: "Finalità e basi giuridiche del trattamento",
    body: (
      <>
        <Table head={["Finalità", "Base giuridica"]} rows={FINALITA} />
        <p>
          Il trattamento necessario all’esecuzione di un contratto con l’interessato, a misure
          precontrattuali da lui richieste o a obblighi di legge non richiede il consenso. Nei
          trattamenti fondati sul legittimo interesse vengono valutati necessità,
          proporzionalità e diritti degli interessati. Non vengono effettuati invii di newsletter
          o comunicazioni promozionali.
        </p>
      </>
    ),
  },
  {
    id: "conferimento",
    title: "Natura del conferimento",
    body: (
      <p>
        Il conferimento dei dati necessari alla gestione delle richieste, all’esecuzione dei
        servizi o all’adempimento degli obblighi normativi è indispensabile. La loro mancata
        comunicazione potrebbe impedire, in tutto o in parte, l’erogazione del servizio
        richiesto. Le informazioni non necessarie sono facoltative.
      </p>
    ),
  },
  {
    id: "percorsi-familiari",
    title: "Percorsi di educazione finanziaria e autonomia economica familiare",
    body: (
      <p>
        Nell’ambito dei programmi Essenza, Armonia, Evoluzione e Orizzonte, le informazioni
        personali, economiche e finanziarie dei partecipanti sono trattate per lo svolgimento
        delle attività educative, la predisposizione degli strumenti operativi e gli eventuali
        incontri di verifica. Gli incontri si svolgono in un ambiente professionale, riservato,
        rispettoso e non giudicante. Ai partecipanti viene fornita un’informativa specifica prima
        della raccolta diretta delle informazioni necessarie.{" "}
        <Link href="/privacy/percorsi-familiari">
          Consulta l’informativa privacy specifica dei percorsi di educazione finanziaria e
          autonomia economica familiare
        </Link>
        .
      </p>
    ),
  },
  {
    id: "voucher",
    title: "Voucher regalo e acquisti effettuati da terzi",
    body: (
      <p>
        Alcuni servizi possono essere acquistati sotto forma di voucher regalo nominativo. In
        tali circostanze, il titolare riceve dall’acquirente dati personali dei beneficiari
        esclusivamente per predisporre, gestire e consentire l’attivazione del voucher. Ai
        beneficiari vengono fornite le informazioni previste dall’articolo 14 GDPR nei termini di
        legge: entro un mese dalla raccolta o, se precedente, al primo contatto o alla prima
        comunicazione ad altro destinatario, salvo le eccezioni applicabili. Il voucher è
        visualizzabile tramite il relativo codice; chi lo riceve deve custodirlo con
        riservatezza. L’acquisto per altre persone non attribuisce all’acquirente alcun diritto
        automatico di accesso alle informazioni personali, economiche o finanziarie condivise dai
        beneficiari. All’acquirente sono comunicate soltanto le informazioni amministrative
        necessarie alla gestione dell’acquisto; ulteriori comunicazioni richiedono un’idonea base
        giuridica, fatti salvi gli obblighi di legge.
      </p>
    ),
  },
  {
    id: "incontri-online",
    title: "Incontri online",
    body: (
      <p>
        Le attività professionali a distanza possono essere svolte tramite Google Meet. I dati
        necessari alla gestione degli appuntamenti, alla comunicazione e allo svolgimento degli
        incontri, compresi voce, immagini e dati tecnici pertinenti, sono trattati per le relative
        finalità. Gli incontri dei percorsi familiari non vengono registrati dal titolare.
      </p>
    ),
  },
  {
    id: "pagamenti",
    title: "Pagamenti online",
    body: (
      <>
        <p>
          I pagamenti sono gestiti da fornitori specializzati. Le modalità disponibili variano in
          funzione del servizio acquistato. Per i percorsi familiari: Stripe per il pagamento in
          unica soluzione e Klarna per l’eventuale pagamento rateale, subordinatamente a
          disponibilità e approvazione del gestore. Per altri servizi può essere disponibile anche
          PayPal.
        </p>
        <p>
          I dati completi delle carte sono gestiti direttamente dai fornitori di pagamento. Il
          titolare riceve le informazioni necessarie a gestire ordini, transazioni e adempimenti
          amministrativi e fiscali. L’email fornita durante il pagamento può essere utilizzata per
          collegare l’ordine all’account del cliente. Le valutazioni di Klarna relative al
          pagamento dilazionato sono gestite dal fornitore autonomamente. Per maggiori
          informazioni:
        </p>
        <ul>
          <li>
            <External href="https://stripe.com/it/privacy">
              Informativa sulla privacy di Stripe
            </External>
          </li>
          <li>
            <External href="https://www.klarna.com/it/privacy/">
              Informativa sulla privacy di Klarna
            </External>
          </li>
          <li>
            <External href="https://www.paypal.com/it/legalhub/privacy-full">
              Informativa sulla privacy di PayPal
            </External>
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "simulatore",
    title: "Simulatore finanziario",
    body: (
      <p>
        Le informazioni inserite nel <Link href="/calcolatore">simulatore finanziario</Link>{" "}
        vengono elaborate nel browser dell’utente, secondo la configurazione del servizio. Se
        l’utente trasmette volontariamente il riepilogo per richiedere una consulenza, le
        informazioni saranno trattate per rispondere alla richiesta e svolgere le attività
        concordate.
      </p>
    ),
  },
  {
    id: "destinatari",
    title: "Destinatari dei dati personali",
    body: (
      <>
        <p>
          I dati potranno essere trattati o comunicati, nei limiti delle rispettive finalità, a
          fornitori di servizi informatici, hosting, autenticazione, archiviazione, posta
          elettronica e videoconferenza; gestori dei pagamenti; consulenti amministrativi,
          fiscali, contabili e legali; collaboratori autorizzati, enti coinvolti nell’erogazione
          dei servizi e autorità pubbliche o giudiziarie nei casi previsti dalla legge.
        </p>
        <p>
          Tra i fornitori tecnologici figurano Google Firebase, Vercel, Google Meet e Stripe,
          oltre agli altri gestori di pagamento disponibili. I soggetti che trattano dati per
          conto del titolare operano, ove applicabile, quali responsabili del trattamento ai sensi
          dell’articolo 28 del GDPR. I soggetti che determinano autonomamente finalità e modalità
          dei propri trattamenti operano come titolari autonomi. I dati non vengono venduti a
          terzi.
        </p>
      </>
    ),
  },
  {
    id: "trasferimenti",
    title: "Trasferimento dei dati fuori dallo Spazio Economico Europeo",
    body: (
      <p>
        L’utilizzo di fornitori tecnologici può comportare trattamenti in Paesi esterni allo
        Spazio Economico Europeo, in particolare negli Stati Uniti. Gli eventuali trasferimenti
        sono effettuati nel rispetto degli articoli 44 e seguenti del GDPR, tramite decisioni di
        adeguatezza della Commissione europea o altre garanzie appropriate, comprese le clausole
        contrattuali standard e le eventuali misure supplementari applicabili. Gli interessati
        possono richiedere informazioni e copia delle garanzie adottate contattando il titolare.
      </p>
    ),
  },
  {
    id: "conservazione",
    title: "Periodi di conservazione",
    body: (
      <>
        <p>
          I dati sono conservati per il periodo necessario alle finalità del trattamento e agli
          obblighi normativi.
        </p>
        <Table head={["Tipologia", "Periodo o criterio"]} rows={CONSERVAZIONE} />
        <p>
          Al termine dei periodi applicabili, i dati vengono cancellati o anonimizzati, salvo
          obblighi normativi o motivate esigenze di tutela dei diritti.
        </p>
      </>
    ),
  },
  {
    id: "sicurezza",
    title: "Sicurezza e riservatezza",
    body: (
      <p>
        Il trattamento avviene mediante strumenti informatici, digitali e, ove necessario,
        cartacei. Il titolare adotta misure tecniche e organizzative adeguate alla natura delle
        informazioni e ai rischi connessi, finalizzate a prevenire accessi non autorizzati,
        perdita, alterazione, distruzione o divulgazione indebita. I documenti personali dei
        clienti non vengono sottoposti ad analisi mediante ChatGPT.
      </p>
    ),
  },
  {
    id: "decisioni-minori",
    title: "Decisioni automatizzate e tutela dei minori",
    body: (
      <p>
        Il titolare non adotta decisioni basate esclusivamente su trattamenti automatizzati che
        producano effetti giuridici o analogamente significativi sugli interessati. Eventuali
        valutazioni automatizzate dei fornitori dei servizi di pagamento sono disciplinate dalle
        rispettive informative. Registrazione e acquisto sono riservati ai maggiorenni. Le
        eventuali attività formative rivolte a minori sono gestite nel rispetto della normativa
        applicabile, con il coinvolgimento di chi esercita la responsabilità genitoriale quando
        necessario.
      </p>
    ),
  },
  {
    id: "cookie",
    title: "Cookie e strumenti di memorizzazione",
    body: (
      <p>
        Per le informazioni sulle tipologie, finalità e modalità di gestione dei cookie e degli
        strumenti di memorizzazione del sito, consultare la{" "}
        <Link href="/cookie-policy">Cookie Policy</Link>.
      </p>
    ),
  },
  {
    id: "diritti",
    title: "Diritti degli interessati",
    body: (
      <>
        <p>
          Ai sensi degli articoli da 15 a 22 GDPR, ciascun interessato può, nei casi e alle
          condizioni previsti:
        </p>
        <ul>
          <li>Accedere ai propri dati e ottenerne copia.</li>
          <li>Richiedere rettifica, integrazione, cancellazione o limitazione del trattamento.</li>
          <li>Esercitare il diritto alla portabilità.</li>
          <li>Opporsi al trattamento fondato sul legittimo interesse.</li>
          <li>
            Revocare il consenso eventualmente prestato, senza pregiudicare la liceità del
            trattamento precedente.
          </li>
          <li>
            Non essere sottoposto a decisioni esclusivamente automatizzate, nei casi previsti dal
            Regolamento.
          </li>
        </ul>
        <p>
          Le richieste possono essere trasmesse a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Il
          titolare risponde entro un mese, salvo proroghe consentite, delle quali l’interessato
          sarà informato.
        </p>
      </>
    ),
  },
  {
    id: "reclamo",
    title: "Diritto di reclamo",
    body: (
      <p>
        È possibile presentare un reclamo al Garante per la protezione dei dati personali (
        <External href="https://www.garanteprivacy.it">www.garanteprivacy.it</External>) o
        rivolgersi all’autorità giudiziaria competente.
      </p>
    ),
  },
  {
    id: "aggiornamenti",
    title: "Aggiornamenti dell’informativa",
    body: (
      <p>
        L’informativa potrà essere aggiornata in relazione a modifiche normative, organizzative e
        tecnologiche o all’introduzione di nuovi servizi. La versione vigente è disponibile sul
        sito con la data dell’ultima revisione. In caso di nuove finalità di trattamento, gli
        interessati saranno informati prima del relativo trattamento secondo la normativa.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy"
      title={
        <>
          Informativa sul trattamento
          <br />
          <span className="serif-italic text-[var(--color-accent)]">dei dati personali.</span>
        </>
      }
      intro={
        <>
          <span className="mb-4 block text-sm text-[var(--color-muted)]">
            Ai sensi degli articoli 13 e 14 del Regolamento UE 2016/679 (GDPR) e del D.Lgs.
            196/2003, come modificato dal D.Lgs. 101/2018.
          </span>
          La tutela dei dati personali, della riservatezza e della dignità delle persone
          rappresenta un principio fondamentale nello svolgimento delle attività professionali di
          Lucrezia Valentino. La presente informativa descrive le modalità di trattamento dei dati
          personali degli utenti che consultano il sito, richiedono informazioni, accedono
          all’area riservata, acquistano prodotti e servizi o partecipano alle attività di
          consulenza, educazione finanziaria, formazione e orientamento.
        </>
      }
      updatedAt={LEGAL_UPDATED_AT}
      sections={SECTIONS}
      footnote={
        <>
          Per il dettaglio dei cookie e degli strumenti di memorizzazione usati dal sito consulta
          la <Link href="/cookie-policy">Cookie Policy</Link>; per le condizioni di acquisto dei
          servizi i <Link href="/termini">Termini e Condizioni</Link>.
        </>
      }
    />
  );
}
