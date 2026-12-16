import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "../../_components/legal-page";
import { LEGAL_UPDATED_AT } from "@/lib/legal/dates";

export const metadata: Metadata = {
  title: "Informativa privacy specifica dei percorsi familiari",
  description:
    "Informativa integrativa ai sensi degli artt. 13 e 14 GDPR per i partecipanti ai percorsi di educazione finanziaria e autonomia economica familiare (Essenza, Armonia, Evoluzione e Orizzonte).",
  robots: { index: true, follow: true },
};

// The text is Lucrezia's "Informativa privacy specifica dei percorsi
// familiari" (email of 16 December 2026), sections 1–8, kept word for word.
// It supplements the general notice at /privacy.
const EMAIL = "s.lucreziavalentino@gmail.com";

const SECTIONS: LegalSection[] = [
  {
    id: "titolare",
    title: "Titolare e contatti",
    body: (
      <p>
        Il titolare del trattamento è Salvatrice Lucrezia Valentino, P. IVA 06204290875,
        raggiungibile all’indirizzo <a href={`mailto:${EMAIL}`}>{EMAIL}</a> e al numero{" "}
        <a href="tel:+393508502846">+39 350 850 2846</a>. Per informazioni sul trattamento e per
        esercitare i propri diritti è possibile rivolgersi direttamente al titolare. Non è stato
        nominato un responsabile della protezione dei dati (DPO), non ricorrendo i presupposti di
        obbligatorietà, come indicato nell’<Link href="/privacy#titolare">informativa generale</Link>.
      </p>
    ),
  },
  {
    id: "dati",
    title: "Dati trattati e provenienza",
    body: (
      <p>
        Sono trattati i dati identificativi e di contatto, le informazioni pertinenti alla
        situazione economica e lavorativa, le entrate, le spese, gli impegni debitori, le
        scadenze, gli obiettivi e le informazioni necessarie al bilancio familiare. I dati sono
        raccolti presso ciascun partecipante; nel caso di voucher regalo, il nominativo e gli
        eventuali recapiti strettamente necessari possono provenire dall’acquirente. Si invita a
        evitare documenti integrali, informazioni identificative di minori o terzi e dati non
        pertinenti; ove possibile, utilizzare dati aggregati o oscurati. Non è richiesta la
        comunicazione di PIN, password o credenziali bancarie.
      </p>
    ),
  },
  {
    id: "finalita",
    title: "Finalità e basi giuridiche",
    body: (
      <p>
        I dati sono utilizzati per rispondere alle richieste, organizzare i colloqui, svolgere gli
        incontri, predisporre materiali operativi personalizzati e verificare i progressi previsti
        dal programma (art. 6, par. 1, lett. b, GDPR, per misure precontrattuali richieste
        dall’interessato o per l’esecuzione del contratto con il partecipante). Gli adempimenti
        amministrativi, contabili e fiscali si fondano sugli obblighi di legge (lett. c). La
        gestione del voucher per beneficiari terzi, la prevenzione degli abusi, la sicurezza e la
        tutela dei diritti si fondano, ove applicabile, sul legittimo interesse del titolare (lett.
        f), previa valutazione di bilanciamento. Il trattamento delle categorie particolari di dati
        ex art. 9 GDPR non è previsto nell’ordinario svolgimento del percorso; qualora si rendesse
        necessario, sarà effettuato solo in presenza di una condizione di liceità applicabile e
        previa informazione degli interessati.
      </p>
    ),
  },
  {
    id: "conferimento",
    title: "Conferimento e riservatezza",
    body: (
      <p>
        Il conferimento dei dati necessari è funzionale all’erogazione del servizio; la mancata
        comunicazione può impedire la personalizzazione o lo svolgimento delle relative attività.
        Le informazioni non necessarie sono facoltative. Gli incontri di coppia prevedono la
        condivisione delle informazioni pertinenti nell’ambito concordato fra i partecipanti;
        nessun dato riservato è comunicato a un familiare estraneo al percorso senza idonea base
        giuridica. La partecipazione è volontaria.
      </p>
    ),
  },
  {
    id: "incontri",
    title: "Incontri, strumenti e conservazione",
    body: (
      <p>
        Gli incontri online si svolgono tramite Google Meet e non sono registrati dal titolare. I
        documenti personali dei partecipanti non sono sottoposti ad analisi tramite ChatGPT. Le
        copie di lavoro dei percorsi sono conservate per la durata degli incontri e degli
        eventuali monitoraggi, e per la gestione della restituzione dei materiali e delle
        richieste residue, comunque non oltre 90 giorni dalla conclusione del percorso o
        dell’ultimo monitoraggio previsto. Decorso tale termine, sono cancellate o anonimizzate,
        salvo obblighi di legge o motivate necessità di tutela dei diritti, limitatamente ai dati
        indispensabili. I dati amministrativi, i contatti e i dati relativi agli ordini seguono i
        periodi o criteri indicati nell’informativa generale; la documentazione contabile è
        conservata per dieci anni, salvo ulteriori obblighi applicabili. Il titolare adotta misure
        tecniche e organizzative adeguate ai rischi delle informazioni trattate.
      </p>
    ),
  },
  {
    id: "destinatari",
    title: "Destinatari, pagamenti e trasferimenti",
    body: (
      <p>
        I dati sono accessibili al titolare e, nei limiti necessari, ai fornitori informatici, di
        posta elettronica e videoconferenza, ai gestori dei pagamenti, ai consulenti
        amministrativi e alle autorità nei casi previsti dalla legge. I fornitori operano secondo
        il ruolo effettivo, come responsabili ex art. 28 GDPR o titolari autonomi. Per questi
        programmi sono previsti Stripe e Klarna, secondo disponibilità e condizioni dei gestori.
        Eventuali trasferimenti al di fuori dello Spazio Economico Europeo avvengono secondo gli
        artt. 44 e seguenti del GDPR, sulla base di decisioni di adeguatezza o di altre garanzie
        appropriate, comprese le clausole contrattuali standard e le eventuali misure
        supplementari applicabili. Per i dettagli sui fornitori e sui trasferimenti si rinvia
        all’<Link href="/privacy">informativa generale</Link>; informazioni e copie delle garanzie
        possono essere richieste al titolare. Il titolare non assume decisioni esclusivamente
        automatizzate con effetti giuridici o analogamente significativi; le eventuali valutazioni
        di Klarna seguono la sua informativa.
      </p>
    ),
  },
  {
    id: "voucher",
    title: "Voucher acquistato da terzi",
    body: (
      <p>
        L’acquirente riceve soltanto le informazioni amministrative necessarie alla gestione
        dell’acquisto. Non acquisisce accesso ai bilanci familiari, ai documenti, alle valutazioni
        o ai contenuti condivisi dai beneficiari. L’informativa è resa a ciascun beneficiario nei
        termini dell’art. 14: entro un mese dalla raccolta indiretta, oppure, se precedente, al
        primo contatto o alla prima comunicazione dei dati a un altro destinatario, salvo
        eccezioni di legge.
      </p>
    ),
  },
  {
    id: "diritti",
    title: "Diritti e reclami",
    body: (
      <>
        <p>
          Nei casi previsti dagli artt. 15–22 GDPR, l’interessato può chiedere accesso, rettifica,
          cancellazione, limitazione e portabilità dei dati, nonché revocare l’eventuale consenso
          senza pregiudicare la liceità del trattamento precedente. Le richieste possono essere
          inviate a <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Il titolare risponde entro un mese,
          salvo proroghe ammesse dalla normativa e comunicate all’interessato. È possibile
          presentare reclamo al Garante per la protezione dei dati personali (
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">
            https://www.garanteprivacy.it
          </a>
          ) o ricorrere all’autorità giudiziaria. L’
          <Link href="/privacy">informativa generale</Link> resta applicabile per gli aspetti non
          specificamente disciplinati nel presente documento.
        </p>
        <p>
          <strong>
            Diritto di opposizione. Ai sensi dell’art. 21 GDPR, l’interessato ha diritto di
            opporsi, per motivi connessi alla propria situazione particolare, al trattamento
            fondato sul legittimo interesse del titolare.
          </strong>
        </p>
      </>
    ),
  },
];

export default function PercorsiPrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy · Percorsi familiari"
      title={
        <>
          Informativa privacy specifica
          <br />
          <span className="serif-italic text-[var(--color-accent)]">dei percorsi familiari.</span>
        </>
      }
      intro={
        <>
          Percorso di educazione finanziaria e autonomia economica familiare — programmi
          Essenza, Armonia, Evoluzione e Orizzonte. Informativa integrativa ai sensi degli artt.
          13 e 14 del Regolamento UE 2016/679 (GDPR) e del D.Lgs. 196/2003 e successive modifiche.
          Da leggere con l’informativa generale disponibile su{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            https://lucreziavalentino.com/privacy
          </Link>
          .
        </>
      }
      updatedAt={LEGAL_UPDATED_AT}
      sections={SECTIONS}
    />
  );
}
