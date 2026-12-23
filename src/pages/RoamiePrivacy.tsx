import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, Mail } from "lucide-react";
import roamieIcon from "../../PORTFOLIO/Roamie/icon_roamie.png";

const controller = {
  name: "Giuseppe Ristaino",
  email: "vrexas.developer@gmail.com",
  country: "Italia",
};

const sections = [
  {
    title: "Dati dell'account",
    items: [
      "Per usare Roamie serve un account: nome, indirizzo email, foto del profilo (facoltativa) e, se accedi con Google o con Apple, l'identificativo che il servizio scelto ci fornisce.",
      "Se accedi con Apple puoi nascondere la tua email: in quel caso riceviamo solo l'indirizzo di inoltro creato da Apple.",
      "L'accesso è gestito da Firebase Authentication. Il titolare non vede né conserva la tua password.",
      "Nome, email e foto possono essere visibili agli altri utenti registrati, che possono cercarti per email per aggiungerti a un viaggio, e ai compagni dei viaggi che condividi.",
      "Vengono salvati anche i consensi e le accettazioni di termini e privacy, con la versione dei documenti e la data.",
    ],
  },
  {
    title: "Età minima",
    items: [
      "Roamie è riservata a chi ha compiuto 18 anni. Quando accetti i termini confermi di averli, e conserviamo questa conferma con la data.",
      "Le versioni Android precedenti, che non chiedono ancora questa conferma, non sono comunque destinate ai minori di 14 anni.",
      "Per segnalare l'account di una persona minorenne scrivi a vrexas.developer@gmail.com.",
    ],
  },
  {
    title: "Viaggi condivisi",
    items: [
      "Viaggi (nome, destinazione, date, foto di copertina), tappe dell'itinerario (nome, indirizzo, coordinate, orari, note), spese (importi, chi ha pagato e per chi) e messaggi della chat, comprese le foto inviate.",
      "Questi dati sono salvati su Google Firebase (Cloud Firestore e Cloud Storage) e sono condivisi con i membri del viaggio.",
      "L'app usa la fotocamera e le foto solo quando scegli un'immagine da caricare.",
      "Quando il creatore elimina un viaggio, una Cloud Function cancella anche tappe, spese, chat, notifiche e foto collegate.",
    ],
  },
  {
    title: "Segnalazioni e blocchi nella chat",
    items: [
      "Nelle versioni che lo prevedono puoi segnalare un messaggio o il suo autore. Conserviamo chi segnala, chi è segnalato, il viaggio, il messaggio con l'eventuale foto, la data e l'esito, per esaminare gli abusi e gestire eventuali contestazioni.",
      "Le persone che blocchi sono salvate in un'area del tuo profilo leggibile solo da te e dalle Cloud Functions.",
    ],
  },
  {
    title: "Mappe, luoghi e posizione",
    items: [
      "Roamie non usa il GPS e non legge la posizione del dispositivo.",
      "Per riconoscere la destinazione e mostrare le tappe sulla mappa, gli indirizzi che scrivi e i punti che scegli sulla mappa vengono convertiti in coordinate o indirizzi dal servizio di geocodifica del dispositivo, fornito da Apple su iPhone e da Google su Android.",
      "La mappa usa Google Maps SDK. La versione attuale dell'app non usa Google Places. Alcune versioni Android precedenti possono usarlo, per gli utenti Premium, nella ricerca della destinazione e nella scelta dei luoghi sulla mappa: in quel caso Google riceve il testo cercato o l'identificativo del luogo toccato.",
      "Se apri le indicazioni stradali, la destinazione viene passata ad Apple Mappe su iPhone o all'app di mappe che scegli su Android.",
      "Google e Apple trattano questi dati secondo le proprie norme (https://policies.google.com/privacy e https://www.apple.com/legal/privacy/).",
    ],
  },
  {
    title: "Suggerimenti con l'intelligenza artificiale",
    items: [
      "Solo per gli utenti Premium e solo quando lo richiedi: l'app invia alla Cloud Function di Roamie la destinazione, le date, le preferenze scelte e le tappe già presenti nel viaggio. Chat, foto, spese ed email restano fuori dalla richiesta.",
      "La Cloud Function inoltra questi dati a Google Gemini API, che restituisce le tappe suggerite. Il titolare non conserva le richieste né le risposte: conserva solo il numero di richieste del mese (massimo 30) per il limite di utilizzo.",
      "Google tratta i dati secondo le condizioni della Gemini API (https://ai.google.dev/gemini-api/terms) e può elaborarli anche fuori dall'Unione Europea. I suggerimenti sono generati automaticamente e possono contenere errori.",
    ],
  },
  {
    title: "Notifiche",
    items: [
      "Per i messaggi della chat, il token di notifica di ogni tuo dispositivo viene salvato in un'area privata del profilo, leggibile solo da te e dalle Cloud Functions che inviano le notifiche tramite Firebase Cloud Messaging. Su iPhone la consegna passa dal servizio di notifiche push di Apple.",
      "La notifica può mostrare un'anteprima del messaggio sulla schermata di blocco, secondo le impostazioni del telefono.",
      "I promemoria di partenza e delle tappe sono programmati sul telefono. Puoi disattivare ogni tipo di notifica dalle impostazioni dell'app o del sistema.",
    ],
  },
  {
    title: "Abbonamento Premium e acquisti",
    items: [
      "I pagamenti sono gestiti interamente dall'App Store di Apple su iPhone e da Google Play su Android: il titolare non riceve i dati della carta o del tuo account di pagamento.",
      "Per attivare o ripristinare Premium e la rimozione della pubblicità, l'app invia la prova d'acquisto a una Cloud Function che la verifica con Apple o con Google. Apple ci comunica anche rinnovi, scadenze e rimborsi.",
      "Conserviamo un'impronta dell'acquisto legata al tuo account, con prodotto, store, stato, data e scadenza, anche per evitare che lo stesso acquisto sblocchi più account.",
    ],
  },
  {
    title: "Pubblicità",
    items: [
      "Il piano gratuito può mostrare annunci di Google AdMob (banner, interstitial e video con premio facoltativi).",
      "Dove richiesto dalla legge, il consenso viene raccolto con Google User Messaging Platform e si può modificare dall'app in Profilo > Privacy degli annunci.",
      "Su Android AdMob può raccogliere l'identificativo pubblicitario del dispositivo, l'indirizzo IP e dati sull'interazione con gli annunci.",
      "Su iPhone Roamie non chiede il permesso di tracciamento (App Tracking Transparency): AdMob non riceve l'identificativo pubblicitario di Apple (IDFA), ma può raccogliere dati tecnici come l'indirizzo IP, il modello del dispositivo e l'interazione con gli annunci.",
      "Con Premium o con l'acquisto \"Rimuovi pubblicità\" gli annunci vengono disattivati.",
    ],
  },
  {
    title: "Fornitori, luogo e sicurezza",
    items: [
      "I dati sono trattati da Google (Firebase, Google Cloud, Maps Platform, Gemini API, AdMob, Google Play) e da Apple (accesso con Apple, App Store, notifiche push, geocodifica) in qualità di responsabili o titolari autonomi, anche in data center negli Stati Uniti, con le garanzie previste dal GDPR.",
      "Le comunicazioni sono cifrate (HTTPS). L'accesso ai viaggi e ai dati privati del profilo è limitato dalle regole di sicurezza di Firestore.",
    ],
  },
  {
    title: "Basi giuridiche e conservazione",
    items: [
      "Account, viaggi condivisi, mappe, notifiche, acquisti e funzioni IA: esecuzione del servizio richiesto (art. 6.1.b GDPR).",
      "Conferma dell'età, segnalazioni, limiti di utilizzo, verifica degli acquisti e prevenzione degli abusi: legittimo interesse del titolare (art. 6.1.f GDPR).",
      "Pubblicità personalizzata: consenso (art. 6.1.a GDPR), revocabile in qualsiasi momento.",
      "I dati restano finché l'account è attivo. Eliminando l'account vengono cancellati come descritto nella pagina di eliminazione account.",
    ],
  },
  {
    title: "Eliminazione dell'account",
    items: [
      "Puoi eliminare l'account in qualsiasi momento dall'app, in Profilo > Elimina account, dopo aver confermato la password, l'account Google o l'account Apple.",
      "Vengono eliminati profilo, foto, account di accesso, i viaggi creati da te con tutto il loro contenuto e il contatore dell'IA. Nei viaggi degli altri esci dal gruppo, i tuoi messaggi diventano anonimi e le tue foto in chat vengono cancellate.",
      "Le spese che hai registrato nei viaggi degli altri restano, senza profilo collegato, perché servono ai conti del gruppo.",
      "I riferimenti degli acquisti e le segnalazioni di abuso possono essere conservati per il tempo necessario a prevenire abusi e gestire contestazioni.",
      "Eliminare l'account non annulla un abbonamento attivo: va annullato dall'App Store o da Google Play, dove lo hai acquistato.",
    ],
  },
  {
    title: "Diritti dell'utente",
    items: [
      "Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità od opposizione scrivendo a vrexas.developer@gmail.com.",
      "Puoi revocare i consensi per il futuro e proporre reclamo al Garante per la protezione dei dati personali (https://www.garanteprivacy.it).",
    ],
  },
];

const RoamiePrivacy = () => {
  return (
    <div className="min-h-screen bg-[#f3f1ec] text-[#1a365d]">
      <section className="border-b border-[#2b2f36] bg-[#14161a] py-16 text-[#f3f1ec] md:py-20">
        <div className="container mx-auto px-6">
          <Link
            to="/portfolio/roamie"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd27a] transition-colors hover:text-[#fe6a34]"
          >
            <ArrowLeft size={16} />
            Torna a Roamie
          </Link>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <div className="mb-5 flex items-center gap-4">
                <img src={roamieIcon} alt="Icona Roamie" className="h-14 w-14 rounded-2xl" />
                <div>
                  <p className="font-mono text-sm font-semibold uppercase tracking-widest text-[#ffd27a]">Roamie</p>
                  <p className="text-sm font-medium text-[#8e9099]">Ultimo aggiornamento: 23 dicembre 2026</p>
                </div>
              </div>
              <h1 className="font-heading text-4xl font-bold leading-tight md:text-6xl">
                Informativa Privacy
              </h1>
              <p className="mt-6 text-lg leading-8 text-[#c4c6cf]">
                Roamie serve a organizzare viaggi di gruppo: per farlo salva l'account, i viaggi condivisi e la chat su Google Firebase. Questa pagina spiega quali dati vengono trattati, da chi e perché.
              </p>
            </div>

            <div className="rounded-lg border border-[#2b2f36] bg-[#1c1f24] p-5 md:min-w-[280px]">
              <div className="mb-4 flex items-center gap-3 text-[#ffd27a]">
                <ShieldCheck size={24} />
                <h2 className="font-heading text-lg font-bold">Titolare</h2>
              </div>
              <p className="text-sm font-semibold">{controller.name}</p>
              <p className="mt-1 text-sm text-[#8e9099]">{controller.country}</p>
              <a
                href={`mailto:${controller.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd27a] transition-colors hover:text-[#fe6a34]"
              >
                <Mail size={16} />
                {controller.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <main className="py-14 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
            <aside className="h-fit rounded-lg border border-[#d9d5cc] bg-white p-6">
              <h2 className="font-heading text-xl font-bold">Sintesi</h2>
              <div className="mt-5 space-y-3 text-sm leading-6 text-[#43474e]">
                <p>Serve un account: nome, email e foto possono essere visibili agli altri utenti registrati.</p>
                <p>Viaggi, tappe, spese e chat sono salvati su Firebase e visibili solo ai membri del viaggio.</p>
                <p>Niente GPS: le coordinate delle tappe arrivano dagli indirizzi che scrivi.</p>
                <p>Le funzioni IA Premium inviano destinazione e tappe a Google Gemini API, senza che il titolare le conservi.</p>
                <p>Puoi eliminare l'account e i dati dall'app in qualsiasi momento.</p>
              </div>
            </aside>

            <div className="space-y-5">
              {sections.map((section) => (
                <section key={section.title} className="rounded-lg border border-[#d9d5cc] bg-white p-6">
                  <h2 className="font-heading text-2xl font-bold">{section.title}</h2>
                  <ul className="mt-5 space-y-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-[#43474e]">
                        <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#fe6a34]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}

              <section className="rounded-lg border border-[#ffd27a] bg-[#fff6dc] p-6">
                <h2 className="font-heading text-2xl font-bold">Contatti</h2>
                <p className="mt-3 text-sm leading-6 text-[#43474e]">
                  Per richieste su privacy, abbonamento o supporto puoi scrivere al titolare all'indirizzo email indicato in questa pagina.
                </p>
                <a
                  href={`mailto:${controller.email}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#fe6a34] px-4 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
                >
                  <Mail size={16} />
                  Scrivi una email
                </a>
                <Link
                  to="/portfolio/roamie/terms"
                  className="ml-3 mt-5 inline-flex items-center gap-2 rounded-lg border border-[#e6cf84] px-4 py-2.5 text-sm font-bold text-[#c2410c] transition-colors hover:border-[#fe6a34]"
                >
                  Termini di utilizzo
                </Link>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RoamiePrivacy;
