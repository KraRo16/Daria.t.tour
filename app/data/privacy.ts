import type { Lang } from "~/i18n/ui";

type L10n = Record<Lang, string>;
export type PrivacyBlock = { p: L10n } | { ul: L10n[] };
export interface PrivacySection {
  title: L10n;
  blocks: PrivacyBlock[];
}

// Плейсхолдеры {{name}}, {{address}}, {{vat}}, {{email}}, {{hosting}} подставляются из LEGAL (app/data/site.ts)

export const PRIVACY_UPDATED: L10n = { it: "dicembre 2026", en: "December 2026", uk: "грудень 2026" };

export const privacyIntro: L10n = {
  it: "Questa informativa è resa ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (“GDPR”) e del D.Lgs. 196/2003 (Codice Privacy) e spiega come vengono trattati i dati personali di chi visita il sito e invia una richiesta di tour.",
  en: "This notice is provided under Articles 13 and 14 of Regulation (EU) 2016/679 (“GDPR”) and Italian Legislative Decree 196/2003 (Privacy Code). It explains how the personal data of people who visit the site and send a tour request is processed.",
  uk: "Ця політика подається відповідно до статей 13 і 14 Регламенту (ЄС) 2016/679 («GDPR») та італійського Законодавчого декрету 196/2003 (Кодекс конфіденційності). Вона пояснює, як обробляються персональні дані тих, хто відвідує сайт і надсилає запит на екскурсію.",
};

export const privacySections: PrivacySection[] = [
  {
    title: { it: "Titolare del trattamento", en: "Data controller", uk: "Володілець даних" },
    blocks: [
      {
        p: {
          it: "Il titolare del trattamento è {{name}}, {{address}}, P. IVA / C.F. {{vat}}. Per qualsiasi richiesta sulla privacy puoi scrivere a {{email}}. Non è stato nominato un Responsabile della protezione dei dati (DPO), perché non obbligatorio.",
          en: "The data controller is {{name}}, {{address}}, VAT no. / tax code {{vat}}. For any privacy request you can write to {{email}}. No Data Protection Officer (DPO) has been appointed, as it is not required.",
          uk: "Володілець даних: {{name}}, {{address}}, ПДВ / податковий код {{vat}}. З будь-яких питань щодо конфіденційності можна писати на {{email}}. Відповідальну особу за захист даних (DPO) не призначено, оскільки це не є обов’язковим.",
        },
      },
    ],
  },
  {
    title: { it: "Dati trattati", en: "Data we process", uk: "Які дані обробляються" },
    blocks: [
      {
        ul: [
          {
            it: "Dati che fornisci tramite il modulo di richiesta: nome e cognome, numero di telefono, indirizzo email, data e ora desiderate, tour scelti e numero di partecipanti.",
            en: "Data you provide through the request form: first and last name, phone number, email address, preferred date and time, selected tours and number of participants.",
            uk: "Дані, які ви надаєте через форму запиту: ім’я та прізвище, номер телефону, адреса електронної пошти, бажані дата й час, обрані екскурсії та кількість учасників.",
          },
          {
            it: "Dati che mi invii spontaneamente scrivendomi via email, Telegram, WhatsApp o Instagram (ad esempio nome utente, numero di telefono e contenuto dei messaggi).",
            en: "Data you send me voluntarily by writing via email, Telegram, WhatsApp or Instagram (for example username, phone number and message content).",
            uk: "Дані, які ви добровільно надсилаєте, пишучи на електронну пошту, в Telegram, WhatsApp або Instagram (наприклад, ім’я користувача, номер телефону та зміст повідомлень).",
          },
          {
            it: "Dati tecnici di navigazione (indirizzo IP, data e ora, pagine richieste, tipo di browser), registrati nei log del server dal fornitore di hosting per il funzionamento e la sicurezza del sito.",
            en: "Technical browsing data (IP address, date and time, requested pages, browser type) recorded in server logs by the hosting provider for the operation and security of the site.",
            uk: "Технічні дані перегляду (IP-адреса, дата й час, запитані сторінки, тип браузера), які хостинг-провайдер записує в журнали сервера для роботи та безпеки сайту.",
          },
          {
            it: "Preferenze salvate sul tuo dispositivo: la lingua scelta e i tour aggiunti alla tua giornata (vedi “Cookie e strumenti simili”).",
            en: "Preferences saved on your device: the language you chose and the tours you added to your day (see “Cookies and similar tools”).",
            uk: "Налаштування, збережені на вашому пристрої: обрана мова та екскурсії, додані до вашого дня (див. «Cookie та подібні засоби»).",
          },
        ],
      },
    ],
  },
  {
    title: { it: "Finalità e basi giuridiche", en: "Purposes and legal bases", uk: "Цілі та правові підстави" },
    blocks: [
      {
        ul: [
          {
            it: "Rispondere alla tua richiesta, verificare la disponibilità, concordare e organizzare il tour. Base giuridica: esecuzione di misure precontrattuali adottate su tua richiesta e, se il tour viene confermato, esecuzione del contratto (art. 6, par. 1, lett. b GDPR).",
            en: "To reply to your request, check availability, agree on and organise the tour. Legal basis: steps taken at your request before entering into a contract and, if the tour is confirmed, performance of the contract (Art. 6(1)(b) GDPR).",
            uk: "Щоб відповісти на ваш запит, перевірити доступність, домовитися про екскурсію та організувати її. Правова підстава: дії на ваш запит до укладення договору, а якщо екскурсію підтверджено, то виконання договору (ст. 6(1)(b) GDPR).",
          },
          {
            it: "Adempiere agli obblighi amministrativi, contabili e fiscali connessi ai servizi prenotati. Base giuridica: obbligo legale (art. 6, par. 1, lett. c GDPR).",
            en: "To fulfil administrative, accounting and tax obligations related to the services booked. Legal basis: legal obligation (Art. 6(1)(c) GDPR).",
            uk: "Щоб виконувати адміністративні, облікові та податкові зобов’язання, пов’язані із замовленими послугами. Правова підстава: юридичний обов’язок (ст. 6(1)(c) GDPR).",
          },
          {
            it: "Garantire la sicurezza del sito, prevenire abusi e spam (ad esempio limitando il numero di invii dal modulo, con conservazione dell’indirizzo IP in forma di hash per un’ora) e tutelare i miei diritti in sede giudiziaria. Base giuridica: legittimo interesse (art. 6, par. 1, lett. f GDPR).",
            en: "To keep the site secure, prevent abuse and spam (for example by limiting the number of form submissions, keeping the IP address as a hash for one hour) and to defend my rights in legal proceedings. Legal basis: legitimate interest (Art. 6(1)(f) GDPR).",
            uk: "Щоб забезпечувати безпеку сайту, запобігати зловживанням і спаму (наприклад, обмежуючи кількість відправлень форми й зберігаючи IP-адресу у вигляді хеша протягом години) та захищати мої права в суді. Правова підстава: законний інтерес (ст. 6(1)(f) GDPR).",
          },
        ],
      },
      {
        p: {
          it: "Non svolgo attività di marketing, non invio newsletter e non effettuo profilazione. Se in futuro lo facessi, ti chiederei prima un consenso specifico.",
          en: "I do not carry out marketing, send newsletters or profile users. If I ever do, I will first ask for your specific consent.",
          uk: "Я не займаюся маркетингом, не розсилаю новини й не профілюю користувачів. Якщо це колись зміниться, я спершу попрошу вашу окрему згоду.",
        },
      },
    ],
  },
  {
    title: { it: "Natura del conferimento", en: "Whether providing data is mandatory", uk: "Обов’язковість надання даних" },
    blocks: [
      {
        p: {
          it: "Il conferimento dei dati richiesti nel modulo è facoltativo, ma senza di essi non posso rispondere alla tua richiesta né organizzare il tour.",
          en: "Providing the data requested in the form is optional, but without it I cannot reply to your request or organise the tour.",
          uk: "Надання даних, яких вимагає форма, є добровільним, але без них я не зможу відповісти на ваш запит чи організувати екскурсію.",
        },
      },
    ],
  },
  {
    title: { it: "Destinatari dei dati", en: "Recipients of the data", uk: "Одержувачі даних" },
    blocks: [
      {
        p: {
          it: "I dati sono accessibili solo a me. Per il funzionamento del sito mi avvalgo di fornitori che trattano i dati per mio conto in qualità di responsabili del trattamento (art. 28 GDPR): il fornitore di hosting e di posta elettronica ({{hosting}}). I dati non sono diffusi né venduti a terzi e possono essere comunicati ad autorità pubbliche solo se previsto dalla legge. Se mi contatti tramite Telegram, WhatsApp o Instagram, quei servizi trattano i tuoi dati come titolari autonomi, secondo le proprie informative.",
          en: "Your data is accessible only to me. To run the site I use providers that process data on my behalf as data processors (Art. 28 GDPR): the hosting and email provider ({{hosting}}). Data is not disclosed or sold to third parties and may be communicated to public authorities only where required by law. If you contact me through Telegram, WhatsApp or Instagram, those services process your data as independent controllers under their own privacy notices.",
          uk: "Ваші дані доступні лише мені. Для роботи сайту я користуюся постачальниками, які обробляють дані від мого імені як оброблювачі (ст. 28 GDPR): хостинг і електронна пошта ({{hosting}}). Дані не розголошуються і не продаються третім особам, а державним органам можуть передаватися лише у випадках, передбачених законом. Якщо ви зв’язуєтеся зі мною через Telegram, WhatsApp або Instagram, ці сервіси обробляють ваші дані як самостійні володільці відповідно до власних політик.",
        },
      },
    ],
  },
  {
    title: { it: "Trasferimenti fuori dall’UE", en: "Transfers outside the EU", uk: "Передача за межі ЄС" },
    blocks: [
      {
        p: {
          it: "Non trasferisco intenzionalmente i dati personali al di fuori dello Spazio Economico Europeo. Se un fornitore dovesse farlo, avverrebbe solo con le garanzie previste dal GDPR (decisione di adeguatezza o clausole contrattuali standard).",
          en: "I do not intentionally transfer personal data outside the European Economic Area. If a provider were to do so, it would only be with the safeguards required by the GDPR (an adequacy decision or standard contractual clauses).",
          uk: "Я не передаю персональні дані за межі Європейського економічного простору навмисно. Якщо постачальник це робитиме, то лише із гарантіями, передбаченими GDPR (рішення про адекватність або стандартні договірні положення).",
        },
      },
    ],
  },
  {
    title: { it: "Periodo di conservazione", en: "Retention period", uk: "Строк зберігання" },
    blocks: [
      {
        ul: [
          {
            it: "Richieste di tour non concretizzate: fino a 12 mesi dall’ultimo contatto.",
            en: "Tour requests that do not lead to a booking: up to 12 months from the last contact.",
            uk: "Запити на екскурсії, що не призвели до замовлення: до 12 місяців від останнього контакту.",
          },
          {
            it: "Documentazione amministrativa e fiscale dei servizi effettivamente prestati: 10 anni, come previsto dalla legge.",
            en: "Administrative and tax records of services actually provided: 10 years, as required by law.",
            uk: "Адміністративна та податкова документація щодо фактично наданих послуг: 10 років, як вимагає закон.",
          },
          {
            it: "Log tecnici del server: per il periodo stabilito dal fornitore di hosting, di norma limitato.",
            en: "Technical server logs: for the period set by the hosting provider, normally short.",
            uk: "Технічні журнали сервера: протягом строку, встановленого хостинг-провайдером, зазвичай короткого.",
          },
          {
            it: "Dati salvati sul tuo dispositivo: restano finché non li cancelli dal browser.",
            en: "Data saved on your device: until you delete it from your browser.",
            uk: "Дані, збережені на вашому пристрої: доки ви не видалите їх у браузері.",
          },
        ],
      },
    ],
  },
  {
    title: { it: "Cookie e strumenti simili", en: "Cookies and similar tools", uk: "Cookie та подібні засоби" },
    blocks: [
      {
        p: {
          it: "Questo sito non utilizza cookie di profilazione né strumenti di analisi o pubblicitari di terze parti e non incorpora contenuti esterni (font, mappe o video sono serviti dal sito stesso). Utilizza solo la memoria locale del browser (localStorage) per ricordare, sul tuo dispositivo, la lingua scelta e i tour che hai aggiunto alla tua giornata. Si tratta di strumenti tecnici necessari al servizio richiesto, per i quali non serve il consenso (art. 122 del Codice Privacy; Linee guida cookie del Garante del 10 giugno 2021). I link ai social (Telegram, WhatsApp, Instagram) portano a siti esterni con proprie informative.",
          en: "This site does not use profiling cookies or third-party analytics or advertising tools, and it does not embed external content (fonts, maps or videos are served by the site itself). It only uses the browser’s local storage (localStorage) to remember, on your device, the language you chose and the tours you added to your day. These are technical tools necessary for the service you requested, which do not require consent (Art. 122 of the Italian Privacy Code; Garante’s cookie guidelines of 10 June 2021). Links to social networks (Telegram, WhatsApp, Instagram) lead to external sites with their own privacy notices.",
          uk: "Цей сайт не використовує cookie для профілювання, сторонні засоби аналітики чи реклами й не вбудовує зовнішній вміст (шрифти, карти чи відео надаються самим сайтом). Він лише використовує локальне сховище браузера (localStorage), щоб на вашому пристрої запам’ятати обрану мову та екскурсії, додані до вашого дня. Це технічні засоби, необхідні для запитаної вами послуги, які не потребують згоди (ст. 122 італійського Кодексу конфіденційності; настанови Garante щодо cookie від 10 червня 2021 року). Посилання на соцмережі (Telegram, WhatsApp, Instagram) ведуть на зовнішні сайти з власними політиками конфіденційності.",
        },
      },
    ],
  },
  {
    title: { it: "I tuoi diritti", en: "Your rights", uk: "Ваші права" },
    blocks: [
      {
        p: {
          it: "In qualsiasi momento puoi chiedere l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (artt. 15–22 GDPR), scrivendo a {{email}}. Risponderò entro un mese (art. 12 GDPR). Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it, Piazza Venezia 11, 00187 Roma) o all’autorità del Paese UE in cui risiedi o lavori, e di rivolgerti all’autorità giudiziaria.",
          en: "At any time you can ask for access to your data, rectification, erasure, restriction of processing, portability, and object to the processing (Arts. 15–22 GDPR), by writing to {{email}}. I will reply within one month (Art. 12 GDPR). You also have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali, www.garanteprivacy.it, Piazza Venezia 11, 00187 Rome) or with the authority of the EU country where you live or work, and to apply to the courts.",
          uk: "У будь-який момент ви можете звернутися з вимогою про доступ до даних, виправлення, видалення, обмеження обробки, перенесення даних або заперечити проти обробки (ст. 15–22 GDPR), написавши на {{email}}. Я відповім протягом одного місяця (ст. 12 GDPR). Ви також маєте право подати скаргу до італійського органу із захисту даних (Garante per la protezione dei dati personali, www.garanteprivacy.it, Piazza Venezia 11, 00187 Рим) або до органу країни ЄС, де ви проживаєте чи працюєте, і звернутися до суду.",
        },
      },
    ],
  },
  {
    title: { it: "Decisioni automatizzate", en: "Automated decision-making", uk: "Автоматизовані рішення" },
    blocks: [
      {
        p: {
          it: "Non è presente alcun processo decisionale automatizzato né attività di profilazione (art. 22 GDPR).",
          en: "There is no automated decision-making or profiling (Art. 22 GDPR).",
          uk: "Автоматизованого прийняття рішень і профілювання не здійснюється (ст. 22 GDPR).",
        },
      },
    ],
  },
  {
    title: { it: "Minori", en: "Minors", uk: "Неповнолітні" },
    blocks: [
      {
        p: {
          it: "Il sito è rivolto a persone maggiorenni. Le richieste di tour che riguardano minori devono essere effettuate da un genitore o da chi ne esercita la responsabilità.",
          en: "The site is aimed at adults. Tour requests involving minors must be made by a parent or by whoever holds parental responsibility.",
          uk: "Сайт призначений для повнолітніх. Запити на екскурсії за участі неповнолітніх мають надсилати батьки або особи, які відповідають за дитину.",
        },
      },
    ],
  },
  {
    title: { it: "Modifiche a questa informativa", en: "Changes to this notice", uk: "Зміни до цієї політики" },
    blocks: [
      {
        p: {
          it: "Questa informativa può essere aggiornata nel tempo: la data dell’ultimo aggiornamento è indicata in alto.",
          en: "This notice may be updated over time: the date of the latest update is shown at the top.",
          uk: "Цю політику може бути оновлено: дата останнього оновлення вказана вгорі.",
        },
      },
    ],
  },
];
