import { getT, type Lang } from "~/i18n/ui";
import cittaAlta from "~/assets/tours/citta-alta.jpg";
import accademiaCarrara from "~/assets/tours/accademia-carrara.jpg";
import gamec from "~/assets/tours/gamec.jpg";
import centroStorico from "~/assets/tours/centro-storico.jpg";
import pinacotecaBrera from "~/assets/tours/pinacoteca-di-brera.jpg";
import palazzoCitterio from "~/assets/tours/palazzo-citterio.jpg";
import cittaAltaSm from "~/assets/tours/citta-alta-sm.jpg";
import accademiaCarraraSm from "~/assets/tours/accademia-carrara-sm.jpg";
import gamecSm from "~/assets/tours/gamec-sm.jpg";
import centroStoricoSm from "~/assets/tours/centro-storico-sm.jpg";
import pinacotecaBreraSm from "~/assets/tours/pinacoteca-di-brera-sm.jpg";
import palazzoCitterioSm from "~/assets/tours/palazzo-citterio-sm.jpg";

export type City = "bergamo" | "milano";
export const cities: City[] = ["bergamo", "milano"];

export type Theme = "painting" | "architecture" | "contemporary";
export const themes: Theme[] = ["painting", "architecture", "contemporary"];

type L10n = Record<Lang, string>;
export type Stop = string | L10n; // имя собственное (не переводится) или переводимое название

export interface Extras {
  ticket?: "museum" | "museumChurches" | "duomo";
  audioguide?: number; // € с человека
}

/** Тариф варианта: для малых групп цена «с человека», для остальных фиксированная. */
export interface Pricing {
  perPerson?: { upTo: number; price: number }; // группы от MIN_PEOPLE до upTo человек: price × число людей
  fixed: number; // фиксированная цена для остальных групп (до максимума)
}

/** Вариант тура: у большинства туров он один; у Città Alta и Centro storico их два. */
export interface Variant {
  id: string; // "base", "basilica", "duomo"
  label?: L10n; // подпись кнопки-переключателя (обязательна, если вариантов больше одного)
  durationH: number;
  pricing: Pricing;
  /** Подробное описание (scheda dettagliata). Разметка: **жирный**, *курсив* (см. lib/rich.tsx). */
  details: L10n;
  stops: Stop[]; // остановки маршрута по порядку
  stopImages?: (string | undefined)[]; // фото остановок по индексу; пока не заполнено
  extras: Extras;
}

interface TourSource {
  id: string; // slug, потом пригодится для страницы тура
  city: City;
  name: string; // имя собственное, не переводится
  themes: Theme[];
  maxGroup: number;
  gradient: string; // фон на время загрузки фото
  image: string;
  thumb: string; // уменьшенная копия для сетки, гирлянды и миниатюр
  imagePosition: string; // какая часть кадра остаётся видимой при обрезке (object-position)
  subtitle: L10n;
  description: L10n; // короткий текст для главной страницы
  meetingPoint: string; // адрес «ritrovo»
  durationNote?: L10n; // пометка к диапазону длительности («con Duomo»)
  variants: Variant[];
}

/** Tour = источник + поля, которые вычисляются из вариантов (их использует главная страница). */
export interface Tour extends TourSource {
  duration: { min: number; max?: number; note?: L10n };
  stops: Stop[]; // остановки самого полного (последнего) варианта
  extras: Extras;
}

const caseTorri: Stop = { it: "Case-torri", en: "Tower-houses", uk: "Будинки-вежі" };

const stopPhotos = import.meta.glob<string>("../assets/stops/*.jpg", { eager: true, import: "default" });

function photos(tourId: string, names: string[]): (string | undefined)[] {
  return names.map((n) => {
    const url = stopPhotos[`../assets/stops/${tourId}-${n}.jpg`];
    if (!url && import.meta.env.DEV) console.warn(`[tours] нет фото остановки: ${tourId}-${n}.jpg`);
    return url;
  });
}

const cittaAltaStops: Stop[] = [
  "Piazza Mercato delle Scarpe",
  "Rocca",
  caseTorri,
  "Piazza Vecchia",
  "Cappella Colleoni",
  "Basilica di Santa Maria Maggiore",
];
const cittaAltaPhotos = photos("citta-alta", [
  "piazza-mercato-delle-scarpe",
  "rocca",
  "case-torri",
  "piazza-vecchia",
  "cappella-colleoni",
  "santa-maria-maggiore",
]);

const centroStoricoStops: Stop[] = [
  "Castello Sforzesco",
  "Via Dante",
  "Piazza dei Mercanti",
  "Duomo",
  "Galleria Vittorio Emanuele II",
  "Piazza della Scala",
];
const centroStoricoPhotos = photos("centro-storico", [
  "castello-sforzesco",
  "via-dante",
  "piazza-dei-mercanti",
  "duomo",
  "galleria-vittorio-emanuele-ii",
  "piazza-della-scala",
]);

const source: TourSource[] = [
  {
    id: "citta-alta",
    city: "bergamo",
    name: "Città Alta",
    themes: ["architecture"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#ffd27a,#e58a2e 55%,#7a3b22)",
    image: cittaAlta,
    thumb: cittaAltaSm,
    imagePosition: "52% 50%",
    subtitle: {
      it: "Centro storico di Bergamo",
      en: "Bergamo’s old town",
      uk: "Історичний центр Бергамо",
    },
    description: {
      it: "Una stratificazione storica di epoche romana, medioevale e rinascimentale.",
      en: "A historical stratification of Roman, medieval and Renaissance eras.",
      uk: "Історичні нашарування римської, середньовічної та ренесансної епох.",
    },
    meetingPoint: "Piazza Mercato delle Scarpe, 24129 Bergamo BG",
    durationNote: {
      it: "con la Basilica Santa Maria Maggiore",
      en: "including the Basilica of Santa Maria Maggiore",
      uk: "з базилікою Санта-Марія-Маджоре",
    },
    variants: [
      {
        id: "base",
        label: { it: "Centro storico", en: "Old town", uk: "Історичний центр" },
        durationH: 1.5,
        pricing: { perPerson: { upTo: 3, price: 40 }, fixed: 160 },
        details: {
          it: "Respira l’atmosfera medioevale di **Città Alta**! Ci troviamo in **Piazza Mercato delle Scarpe**, porta d’ingresso a un mondo di pietra e storia, e saliamo fino alla **Rocca**, dove la vista mozzafiato ti farà scattare le tue foto migliori! Da lì ci addentriamo tra le **case-torri** che evocano la Bergamo medievale, proseguendo tra **l’antico lavatoio** e la strada parallela alla **Corsarola**, all’improvviso ci ritroveremo sulla splendida **Piazza Vecchia**. E quando pensi di aver già visto il meglio, ecco **Piazza Duomo**, dove la **Basilica di Santa Maria Maggiore** e la **Cappella Colleoni** ti aspettano per un finale indimenticabile. Un’ora e mezza che ti farà guardare Bergamo con occhi nuovi: vieni a scoprirla con me!",
          en: "Breathe in the medieval atmosphere of **Città Alta**! We meet in **Piazza Mercato delle Scarpe**, the gateway to a world of stone and history, and climb up to the **Rocca**, where the breathtaking view will give you your best photos! From there we wander among the **tower-houses** that evoke medieval Bergamo, continuing past the **old wash-house** and the street running parallel to the **Corsarola**, until we suddenly find ourselves on the splendid **Piazza Vecchia**. And just when you think you’ve already seen the best, here is **Piazza Duomo**, where the **Basilica of Santa Maria Maggiore** and the **Colleoni Chapel** await you for an unforgettable finale. An hour and a half that will make you look at Bergamo with new eyes: come and discover it with me!",
          uk: "Відчуйте середньовічну атмосферу **Città Alta**! Ми зустрічаємося на **Piazza Mercato delle Scarpe** — біля воріт у світ каменю та історії — і піднімаємося до **Рокки**, де захопливий краєвид подарує вам найкращі кадри! Звідти ми заглиблюємося серед **будинків-веж**, що нагадують середньовічний Бергамо, і йдемо повз **стародавню громадську пральню** та вулицю, паралельну до **Корсароли**, аж поки раптом не опиняємося на чудовій **Piazza Vecchia**. І коли ви думаєте, що вже бачили найкраще, перед вами **Piazza Duomo**, де на вас чекають **базиліка Санта-Марія-Маджоре** та **капела Коллеоні** — незабутній фінал. Півтори години, що змусять вас поглянути на Бергамо новими очима: приходьте відкривати його разом зі мною!",
        },
        stops: cittaAltaStops,
        stopImages: cittaAltaPhotos,
        extras: { ticket: "museumChurches", audioguide: 2.5 },
      },
      {
        id: "basilica",
        label: { it: "Con la Basilica", en: "With the Basilica", uk: "З базилікою" },
        durationH: 2,
        pricing: { perPerson: { upTo: 3, price: 50 }, fixed: 180 },
        details: {
          it: "Hai tempo due ore e vuoi scoprire qualcosa di più? Partiamo da **Piazza Mercato delle Scarpe**, conquistiamo il panorama della Rocca e camminiamo tra le **case-torri** fino a **Piazza Vecchia** e alla magnifica **Cappella Colleoni**. Poi arriva il momento più emozionante: varchiamo la soglia della **Basilica di Santa Maria Maggiore** ed entriamo in uno scrigno d’arte barocca. Qui ti accompagno alla scoperta delle tarsie del coro, dove il genio di **Lorenzo Lotto** prende forma nel legno grazie alla maestria di **Giovan Francesco Capoferri**. Chiudiamo con un omaggio a **Gaetano Donizetti**, davanti alla tomba del grande compositore bergamasco. Due ore di meraviglia, da vivere insieme: ti aspetto in Città Alta!",
          en: "Have two hours and want to discover something more? We start from **Piazza Mercato delle Scarpe**, take in the panorama of the Rocca and walk among the **tower-houses** to **Piazza Vecchia** and the magnificent **Colleoni Chapel**. Then comes the most exciting moment: we step through the doors of the **Basilica of Santa Maria Maggiore** and enter a treasure chest of Baroque art. Here I’ll guide you to the inlaid wooden panels of the choir, where the genius of **Lorenzo Lotto** takes shape in wood thanks to the mastery of **Giovan Francesco Capoferri**. We close with a tribute to **Gaetano Donizetti**, before the tomb of the great Bergamo-born composer. Two hours of wonder, to be lived together: I’m waiting for you in Città Alta!",
          uk: "Маєте дві години й хочете відкрити більше? Починаємо з **Piazza Mercato delle Scarpe**, підкорюємо панораму Рокки й крокуємо між **будинками-вежами** до **Piazza Vecchia** та чудової **капели Коллеоні**. Потім настає найзахопливіший момент: ми переступаємо поріг **базиліки Санта-Марія-Маджоре** й потрапляємо до скарбниці бароко. Тут я проведу вас до інтарсій хору, де геній **Лоренцо Лотто** оживає в дереві завдяки майстерності **Джован Франческо Капоферрі**. Завершуємо вшануванням **Гаетано Доніцетті** біля гробниці великого композитора з Бергамо. Дві години див, які варто пережити разом: чекаю на вас у Città Alta!",
        },
        stops: cittaAltaStops,
        stopImages: cittaAltaPhotos,
        extras: { ticket: "museumChurches", audioguide: 2.5 },
      },
    ],
  },
  {
    id: "accademia-carrara",
    city: "bergamo",
    name: "Accademia Carrara",
    themes: ["painting"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#f2a65a,#b5532f 55%,#4a2418)",
    image: accademiaCarrara,
    thumb: accademiaCarraraSm,
    imagePosition: "50% 25%",
    subtitle: {
      it: "Dal Gotico all’Ottocento",
      en: "From Gothic to the 19th century",
      uk: "Від готики до XIX століття",
    },
    description: {
      it: "Dipinti preziosi dal Gotico all’Ottocento, un’immersione totale nella storia dell’arte.",
      en: "Precious paintings from the Gothic to the 19th century: a total immersion in the history of art.",
      uk: "Коштовні полотна від готики до XIX століття: повне занурення в історію мистецтва.",
    },
    meetingPoint: "Piazza Giacomo Carrara, 24121 Bergamo BG",
    variants: [
      {
        id: "base",
        durationH: 1.5,
        pricing: { perPerson: { upTo: 3, price: 40 }, fixed: 160 },
        details: {
          it: "Alla scoperta dell’evoluzione della pittura nel corso dei secoli! In un’ora e mezza attraversiamo la pittura **dal Gotico del Trecento fino all’Ottocento**, con il Romanticismo di **Francesco Hayez** e la stagione che conduce al Divisionismo di **Pellizza da Volpedo**. La visita si accende già sulle scale, dove *Conversazioni Sacre* del duo californiano **Fallen Fruit** ti avvolge in un’esplosione di immagini ispirate alle collezioni del museo e alla città. Entriamo poi nel cuore del **Rinascimento**, tra la delicata intimità della *Madonna col Bambino* di **Andrea Mantegna** e l’umanità delle Madonne di **Giovanni Bellini**. Ed ecco il momento che toglie il fiato: il *San Sebastiano* di **Raffaello**, con il suo sguardo sognante. **Sandro Botticelli** ci presenta il fascino del *Ritratto di Giuliano de’ Medici*, mentre **Lorenzo Lotto** ci conquista con il *Ritratto di Lucina Brembati*. Novanta minuti, secoli di bellezza: vieni a scoprire con me le storie dietro i capolavori!",
          en: "Discover how painting evolved across the centuries! In an hour and a half we travel through painting **from the Gothic of the 14th century to the 19th century**, with the Romanticism of **Francesco Hayez** and the season leading to the Divisionism of **Pellizza da Volpedo**. The visit lights up already on the stairs, where *Conversazioni Sacre* by the Californian duo **Fallen Fruit** wraps you in an explosion of images inspired by the museum’s collections and the city. Then we enter the heart of the **Renaissance**, between the delicate intimacy of the *Madonna and Child* by **Andrea Mantegna** and the humanity of the Madonnas by **Giovanni Bellini**. And here is the breathtaking moment: the *Saint Sebastian* by **Raphael**, with his dreamy gaze. **Sandro Botticelli** presents the charm of the *Portrait of Giuliano de’ Medici*, while **Lorenzo Lotto** wins us over with the *Portrait of Lucina Brembati*. Ninety minutes, centuries of beauty: come and discover with me the stories behind the masterpieces!",
          uk: "Відкриваємо, як упродовж століть розвивався живопис! За півтори години ми пройдемо шлях **від готики XIV століття до XIX століття**: з романтизмом **Франческо Айєса** та епохою, що веде до дивізіонізму **Пелліци да Вольпедо**. Візит «спалахує» вже на сходах, де *Conversazioni Sacre* каліфорнійського дуету **Fallen Fruit** огортає вас вибухом образів, натхненних колекціями музею й містом. Потім ми входимо в серце **Ренесансу**: між ніжною інтимністю *Мадонни з Немовлям* **Андреа Мантеньї** та людяністю мадонн **Джованні Белліні**. І ось момент, що перехоплює подих: *Святий Себастьян* **Рафаеля** з його мрійливим поглядом. **Сандро Боттічеллі** відкриває принадність *Портрета Джуліано Медічі*, а **Лоренцо Лотто** підкорює нас *Портретом Лучини Брембаті*. Дев’яносто хвилин, століття краси: приходьте разом зі мною відкривати історії за шедеврами!",
        },
        stops: [
          "Fallen Fruit",
          "Mantegna",
          "Bellini",
          "Raffaello",
          "Botticelli",
          "Lotto",
          "Hayez",
          "Pellizza da Volpedo",
          "Previati",
        ],
        stopImages: photos("accademia-carrara", [
          "fallen-fruit",
          "mantegna",
          "bellini",
          "raffaello",
          "botticelli",
          "lotto",
          "hayez",
          "pellizza-da-volpedo",
          "previati",
        ]),
        extras: { ticket: "museum", audioguide: 1 },
      },
    ],
  },
  {
    id: "gamec",
    city: "bergamo",
    name: "GAMeC",
    themes: ["contemporary"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#ffe066,#f08a1c 50%,#b83a2a)",
    image: gamec,
    thumb: gamecSm,
    imagePosition: "50% 50%",
    subtitle: {
      it: "Galleria d’Arte Moderna e Contemporanea",
      en: "Modern and Contemporary Art Gallery",
      uk: "Галерея сучасного мистецтва",
    },
    description: {
      it: "Le avanguardie del Novecento e Arte Contemporanea: capirle senza fatica!",
      en: "The 20th-century avant-gardes and contemporary art: understanding them without effort!",
      uk: "Авангарди XX століття та сучасне мистецтво: зрозуміти їх без зусиль!",
    },
    meetingPoint: "Piazza Giacomo Carrara, 24121 Bergamo BG",
    variants: [
      {
        id: "base",
        durationH: 1,
        pricing: { perPerson: { upTo: 3, price: 40 }, fixed: 160 },
        details: {
          it: "Ti è mai capitato di fermarti davanti a un’opera e pensare: “Sì, ma che cosa vuol dire?” Alla GAMeC partiamo proprio da lì. Ti accompagno con parole semplici e ti aiuto a osservare, così che **avanguardie** e **arte contemporanea** diventino un terreno da esplorare con curiosità. Passeremo dal **Futurismo** di **Giacomo Balla** all’**Astrattismo** di **Wassily Kandinsky**, dalla **Metafisica** di **Giorgio de Chirico** alla ricerca silenziosa di **Giorgio Morandi**, fino alla scultura di **Giacomo Manzù**. Poi ci avvicineremo al presente con **Andrea Mastrovito** e **Berlinde De Bruyckere**, lasciando spazio alle domande, alle impressioni e anche ai dubbi. Passeremo attraverso anche le mostre temporanee in corso. Non serve essere esperti, ti guiderò io!",
          en: "Has it ever happened to you to stop in front of a work and think: “Yes, but what does it mean?” At the GAMeC we start right from there. I guide you in simple words and help you look, so that the **avant-gardes** and **contemporary art** become a terrain to explore with curiosity. We’ll move from the **Futurism** of **Giacomo Balla** to the **Abstraction** of **Wassily Kandinsky**, from the **Metaphysical art** of **Giorgio de Chirico** to the silent research of **Giorgio Morandi**, up to the sculpture of **Giacomo Manzù**. Then we’ll come closer to the present with **Andrea Mastrovito** and **Berlinde De Bruyckere**, leaving room for questions, impressions and even doubts. We’ll also walk through the temporary exhibitions currently on. You don’t need to be an expert, I’ll guide you!",
          uk: "Чи траплялося вам зупинитися перед твором і подумати: «Так, але що це означає?» У GAMeC ми починаємо саме звідси. Я супроводжую вас простими словами й допомагаю придивлятися, щоб **авангарди** та **сучасне мистецтво** стали територією, яку цікаво досліджувати. Ми пройдемо від **футуризму** **Джакомо Балли** до **абстракціонізму** **Василя Кандінського**, від **метафізики** **Джорджо де Кіріко** до тихих пошуків **Джорджо Моранді**, аж до скульптури **Джакомо Манцу**. Потім ми наблизимося до сучасності з **Андреа Мастровіто** та **Берлінде де Брюкере**, залишаючи місце для запитань, вражень і навіть сумнівів. Ми також пройдемо поточними тимчасовими виставками. Не треба бути експертом: я проведу вас!",
        },
        stops: [
          "Kandinsky",
          "De Chirico",
          "Morandi",
          "Saraceno",
          "Mastrovito",
          "De Bruyckere",
          { it: "Mostre temporanee", en: "Temporary exhibitions", uk: "Тимчасові виставки" },
        ],
        stopImages: photos("gamec", [
          "kandinsky",
          "de-chirico",
          "morandi",
          "saraceno",
          "mastrovito",
          "de-bruyckere",
          "mostre-temporanee",
        ]),
        extras: { ticket: "museum" },
      },
    ],
  },
  {
    id: "centro-storico",
    city: "milano",
    name: "Centro storico",
    themes: ["architecture"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#ffe9a8,#e9b44c 55%,#7b5a2a)",
    image: centroStorico,
    thumb: centroStoricoSm,
    imagePosition: "50% 40%",
    subtitle: {
      it: "Castello Sforzesco · Duomo",
      en: "Sforza Castle · Duomo",
      uk: "Замок Сфорцеско · Дуомо",
    },
    description: {
      it: "Dal Castello Sforzesco al Duomo, una passeggiata alla scoperta di Milano!",
      en: "From Sforza Castle to the Duomo, a walk to discover Milan!",
      uk: "Від замку Сфорцеско до Дуомо: прогулянка, щоб відкрити Мілан!",
    },
    meetingPoint: "Piazza del Cannone, 20100 Milano MI",
    durationNote: { it: "con Duomo", en: "including the Duomo", uk: "з Дуомо" },
    variants: [
      {
        id: "base",
        label: { it: "Senza Duomo", en: "Without the Duomo", uk: "Без Дуомо" },
        durationH: 2,
        pricing: { fixed: 190 },
        details: {
          it: "Alla scoperta del cuore pulsante di Milano! Partiamo davanti al **Castello Sforzesco**, imponente simbolo della dinastia signorile milanese, e percorriamo l’elegante **Via Dante**, passeggiata ottocentesca che ci conduce verso il centro. In **Piazza Mercanti**, un angolo raccolto, il **Palazzo della Ragione**, iniziato nel 1228, ci riporta alla Milano medievale. Pochi passi ancora e lo spazio si apre su **Piazza Duomo**, grandioso palcoscenico artistico. Qui osserviamo dall’esterno il **Duomo**, capolavoro gotico avviato nel 1386, con il suo spettacolo di guglie e statue. Accanto ci accoglie il maestoso arco d’ingresso della **Galleria Vittorio Emanuele II**, il salotto ottocentesco progettato da Giuseppe Mengoni. Il nostro percorso culmina in **Piazza della Scala**, tra il monumento a **Leonardo da Vinci** e **La Scala**, uno dei teatri d’opera più famosi al mondo! Tra scatti indimenticabili e curiosità, questo tour vi lascerà un ricordo prezioso.",
          en: "Discover the beating heart of Milan! We start in front of the **Sforza Castle**, imposing symbol of the Milanese ruling dynasty, and walk the elegant **Via Dante**, a 19th-century promenade leading us towards the centre. In **Piazza Mercanti**, a secluded corner, the **Palazzo della Ragione**, begun in 1228, takes us back to medieval Milan. A few more steps and the space opens onto **Piazza Duomo**, a grand artistic stage. Here we admire the **Duomo** from the outside, a Gothic masterpiece begun in 1386, with its spectacle of spires and statues. Beside it, the majestic entrance arch of the **Galleria Vittorio Emanuele II** welcomes us, the 19th-century drawing room designed by Giuseppe Mengoni. Our route culminates in **Piazza della Scala**, between the monument to **Leonardo da Vinci** and **La Scala**, one of the most famous opera houses in the world! Between unforgettable photos and curiosities, this tour will leave you with a precious memory.",
          uk: "Відкриваємо серце Мілана, що б’ється! Починаємо перед **замком Сфорцеско** — величним символом міланської правлячої династії — і йдемо елегантною **Via Dante**, прогулянковою вулицею ХІХ століття, що веде нас до центру. На **Piazza Mercanti**, у затишному куточку, **Palazzo della Ragione**, закладений 1228 року, повертає нас у середньовічний Мілан. Ще кілька кроків — і простір відкривається на **Piazza Duomo**, грандіозну мистецьку сцену. Тут ми оглядаємо **Дуомо** ззовні — готичний шедевр, початий 1386 року, з його видовищем шпилів і статуй. Поруч нас зустрічає величний вхідний арковий портал **Galleria Vittorio Emanuele II** — «вітальня» міста ХІХ століття, спроєктована Джузеппе Менгоні. Наш маршрут сягає кульмінації на **Piazza della Scala**, між пам’ятником **Леонардо да Вінчі** та **La Scala** — одним із найвідоміших оперних театрів світу! Між незабутніми знімками й цікавинками ця екскурсія залишить вам цінну згадку.",
        },
        stops: centroStoricoStops,
        stopImages: centroStoricoPhotos,
        extras: { audioguide: 2.5 },
      },
      {
        id: "duomo",
        label: { it: "Con Duomo", en: "With the Duomo", uk: "З Дуомо" },
        durationH: 3,
        pricing: { fixed: 250 },
        details: {
          it: "Hai tempo tre ore e vuoi scoprire qualcosa di più? Questo è il tour che fa per te. Attraversiamo il centro dal **Castello Sforzesco**, passando per **Via Dante** e **Piazza Mercanti**, fino al momento più emozionante: **varchiamo la soglia del Duomo** ed entriamo in uno scrigno di pietra e luce. Qui ti accompagno tra cinque navate e pilastri monumentali, con lo sguardo che sale fino alle volte, mentre le **grandi vetrate** trasformano le storie in colore. Abbassiamo poi gli occhi sui disegni del pavimento in marmo e ci fermiamo davanti alla scultura sorprendente di **Marco d’Agrate**. Avanziamo verso il presbiterio e l’abside, dove arte e devozione si incontrano nel racconto del **Sacro Chiodo**. Usciti dalla cattedrale, la passeggiata continua attraverso i luoghi dell’eleganza milanese, dalla **Galleria Vittorio Emanuele II** a **Piazza della Scala**. Un viaggio emozionante tra le meraviglie gotiche e quelle ottocentesche, un modo più completo per scoprire il cuore di Milano!",
          en: "Have three hours and want to discover something more? This is the tour for you. We cross the centre from the **Sforza Castle**, passing through **Via Dante** and **Piazza Mercanti**, up to the most exciting moment: **we step through the doors of the Duomo** and enter a treasure chest of stone and light. Here I guide you among five naves and monumental pillars, your gaze rising to the vaults, while the **great stained-glass windows** turn stories into colour. Then we lower our eyes to the designs of the marble floor and stop before the surprising sculpture by **Marco d’Agrate**. We move on towards the presbytery and the apse, where art and devotion meet in the story of the **Holy Nail**. Leaving the cathedral, the walk continues through the places of Milanese elegance, from the **Galleria Vittorio Emanuele II** to **Piazza della Scala**. An exciting journey among Gothic and 19th-century wonders, a more complete way to discover the heart of Milan!",
          uk: "Маєте три години й хочете відкрити більше? Це екскурсія для вас. Ми долаємо центр від **замку Сфорцеско** через **Via Dante** та **Piazza Mercanti** до найзахопливішого моменту: **переступаємо поріг Дуомо** й потрапляємо до скарбниці з каменю та світла. Тут я проведу вас поміж п’ятьма нефами та монументальними колонами, поки погляд здіймається до склепінь, а **великі вітражі** перетворюють історії на колір. Потім ми опускаємо очі на малюнки мармурової підлоги й зупиняємося перед дивовижною скульптурою **Марко д’Аграте**. Рухаємося до пресвітерію та апсиди, де мистецтво й побожність зустрічаються в оповіді про **Священний цвях**. Вийшовши з собору, прогулянка триває місцями міланської елегантності — від **Galleria Vittorio Emanuele II** до **Piazza della Scala**. Захоплива подорож поміж готичними дивами й дивами ХІХ століття — повніший спосіб відкрити серце Мілана!",
        },
        stops: centroStoricoStops,
        stopImages: centroStoricoPhotos,
        extras: { ticket: "duomo", audioguide: 2.5 },
      },
    ],
  },
  {
    id: "pinacoteca-di-brera",
    city: "milano",
    name: "Pinacoteca di Brera",
    themes: ["painting"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#f7c873,#c56a3a 55%,#4d2a1c)",
    image: pinacotecaBrera,
    thumb: pinacotecaBreraSm,
    imagePosition: "50% 40%",
    subtitle: {
      it: "Museo d’arte XII–XIX sec.",
      en: "Art museum, 12th–19th c.",
      uk: "Музей мистецтва XII–XIX ст.",
    },
    description: {
      it: "Un viaggio attraverso i capolavori di Brera per scoprire il legame tra i grandi artisti del passato!",
      en: "A journey through Brera’s masterpieces to discover the link between the great artists of the past!",
      uk: "Подорож шедеврами Брери, щоб відкрити зв’язок між великими митцями минулого!",
    },
    meetingPoint: "Pinacoteca di Brera, Via Brera 28, 20121 Milano MI",
    variants: [
      {
        id: "base",
        durationH: 2,
        pricing: { fixed: 180 },
        details: {
          it: "Preparati a un incontro ravvicinato con i grandi maestri del passato! La visita comincia nel **Rinascimento**, con l’audacia prospettica di **Andrea Mantegna** e la commovente umanità di **Giovanni Bellini**. **Piero della Francesca** ci conduce in un mondo di luce e geometria, **Bramante** ci sorprende con la forza quasi scultorea delle sue figure e **Raffaello** ci incanta con equilibrio e armonia. Poi la scena si accende: il dinamismo di **Tintoretto** incontra i colori sontuosi di **Veronese**. Con **Caravaggio**, protagonista della svolta verso il **Barocco**, luce e ombra diventano pura emozione. **Canaletto** ci apre lo sguardo sulle vedute del **Settecento**, mentre **Antonio Canova** ci porta nella bellezza ideale del **Neoclassicismo**. Il viaggio culmina nel **Romanticismo** di **Francesco Hayez**, tra sentimento e passione. Non limitarti a passare davanti ai capolavori: fermati, guardali davvero e lasciati emozionare!",
          en: "Get ready for a close encounter with the great masters of the past! The visit begins in the **Renaissance**, with the perspectival daring of **Andrea Mantegna** and the moving humanity of **Giovanni Bellini**. **Piero della Francesca** leads us into a world of light and geometry, **Bramante** surprises us with the almost sculptural strength of his figures and **Raphael** enchants us with balance and harmony. Then the scene lights up: the dynamism of **Tintoretto** meets the sumptuous colours of **Veronese**. With **Caravaggio**, protagonist of the turn towards the **Baroque**, light and shadow become pure emotion. **Canaletto** opens our eyes to the views of the **18th century**, while **Antonio Canova** takes us into the ideal beauty of **Neoclassicism**. The journey culminates in the **Romanticism** of **Francesco Hayez**, between feeling and passion. Don’t just walk past the masterpieces: stop, really look at them and let yourself be moved!",
          uk: "Приготуйтеся до близької зустрічі з великими майстрами минулого! Візит починається в **Ренесансі**: з перспективною сміливістю **Андреа Мантеньї** та зворушливою людяністю **Джованні Белліні**. **П’єро делла Франческа** веде нас у світ світла й геометрії, **Браманте** дивує майже скульптурною силою своїх постатей, а **Рафаель** зачаровує рівновагою й гармонією. Потім сцена спалахує: динамізм **Тінторетто** зустрічається з розкішними барвами **Веронезе**. З **Караваджо**, героєм повороту до **бароко**, світло й тінь стають чистою емоцією. **Каналетто** розкриває перед нами краєвиди **XVIII століття**, а **Антоніо Канова** переносить нас в ідеальну красу **класицизму**. Подорож сягає вершини в **романтизмі** **Франческо Айєса**, поміж почуттям і пристрастю. Не обмежуйтеся тим, щоб пройти повз шедеври: зупиніться, придивіться до них по-справжньому та дозвольте собі зворушитися!",
        },
        stops: [
          "Mantegna",
          "Bellini",
          "Piero della Francesca",
          "Bramante",
          "Raffaello",
          "Caravaggio",
          "Canaletto",
          "Canova",
          "Hayez",
        ],
        stopImages: photos("pinacoteca-di-brera", [
          "mantegna",
          "bellini",
          "piero-della-francesca",
          "bramante",
          "raffaello",
          "caravaggio",
          "canaletto",
          "canova",
          "hayez",
        ]),
        extras: { ticket: "museum", audioguide: 2 },
      },
    ],
  },
  {
    id: "palazzo-citterio",
    city: "milano",
    name: "Palazzo Citterio",
    themes: ["contemporary"],
    maxGroup: 25,
    gradient: "linear-gradient(160deg,#ffd45c,#ee8f1e 45%,#8a3b4a)",
    image: palazzoCitterio,
    thumb: palazzoCitterioSm,
    imagePosition: "50% 35%",
    subtitle: {
      it: "Museo d’arte del XX sec.",
      en: "20th-century art museum",
      uk: "Музей мистецтва XX ст.",
    },
    description: {
      it: "Le avanguardie del Novecento da assaporare in tutta tranquillità!",
      en: "The 20th-century avant-gardes, to be savoured in complete calm!",
      uk: "Авангарди XX століття, якими можна насолоджуватися без поспіху!",
    },
    meetingPoint: "Palazzo Citterio, Via Brera 14, 20121 Milano MI",
    variants: [
      {
        id: "base",
        durationH: 1,
        pricing: { fixed: 160 },
        details: {
          it: "Sei pronto a fare un salto nel secolo che ha rivoluzionato il modo di guardare? In un’ora ti accompagno a Palazzo Citterio, tra maestri che hanno cercato strade nuove per raccontare il loro tempo. Ci lasciamo travolgere dall’energia **futurista** di **Umberto Boccioni**, per poi entrare nelle atmosfere sospese e **metafisiche** di **Giorgio de Chirico** e **Carlo Carrà**. Con **Giorgio Morandi** il ritmo rallenta e anche gli oggetti più semplici chiedono uno sguardo attento. **Amedeo Modigliani** ci conquista con le sue linee eleganti, **Pablo Picasso** ci sfida a vedere le forme in modo diverso e **Mario Sironi** ci mette davanti a una pittura potente e severa. Ti aiuterò a cogliere dettagli, contrasti e legami, con parole semplici e spazio per le tue domande. Un’ora per guardare il Novecento in tutta la tranquillità!",
          en: "Ready to take a leap into the century that revolutionised the way of looking? In one hour I take you to Palazzo Citterio, among masters who sought new paths to tell the story of their time. We let ourselves be swept away by the **Futurist** energy of **Umberto Boccioni**, then enter the suspended, **Metaphysical** atmospheres of **Giorgio de Chirico** and **Carlo Carrà**. With **Giorgio Morandi** the pace slows down and even the simplest objects ask for a careful look. **Amedeo Modigliani** wins us over with his elegant lines, **Pablo Picasso** challenges us to see forms differently and **Mario Sironi** puts before us a powerful, severe painting. I’ll help you catch details, contrasts and connections, in simple words and with room for your questions. One hour to look at the twentieth century in complete calm!",
          uk: "Готові зробити стрибок у століття, що змінило сам спосіб дивитися? За одну годину я проведу вас до Palazzo Citterio — між майстрами, які шукали нові шляхи, щоб розповісти про свій час. Ми дозволяємо **футуристичній** енергії **Умберто Боччоні** захопити нас, а далі входимо в завислі, **метафізичні** атмосфери **Джорджо де Кіріко** та **Карло Карра**. З **Джорджо Моранді** ритм сповільнюється, і навіть найпростіші предмети просять уважного погляду. **Амедео Модільяні** підкорює своїми елегантними лініями, **Пабло Пікассо** кидає нам виклик бачити форми інакше, а **Маріо Сіроні** ставить перед нами потужний і суворий живопис. Я допоможу вам помітити деталі, контрасти й зв’язки — простими словами й залишаючи місце для ваших запитань. Одна година, щоб подивитися на ХХ століття в цілковитому спокої!",
        },
        stops: ["Boccioni", "Pellizza Da Volpedo", "Carrà", "Morandi", "Modigliani", "Picasso", "Sironi", "Savinio"],
        stopImages: photos("palazzo-citterio", [
          "boccioni",
          "pellizza-da-volpedo",
          "carra",
          "morandi",
          "modigliani",
          "picasso",
          "sironi",
          "savinio",
        ]),
        extras: { ticket: "museum", audioguide: 2 },
      },
    ],
  },
];

function derive(t: TourSource): Tour {
  const hours = t.variants.map((v) => v.durationH);
  const full = t.variants[t.variants.length - 1]; // последний вариант — самый полный
  const [dMin, dMax] = [Math.min(...hours), Math.max(...hours)];
  return {
    ...t,
    duration: { min: dMin, max: dMax > dMin ? dMax : undefined, note: dMax > dMin ? t.durationNote : undefined },
    stops: full.stops,
    extras: full.extras,
  };
}

export const tours: Tour[] = source.map(derive);

export const toursByCity = (city: City) => tours.filter((t) => t.city === city);

/* ---------- правила для страницы Tour ---------- */

export const MIN_PEOPLE = 2;
export const TRAIN_H = 1; // переезд Bergamo ⇄ Milano, часы
export const PAUSE_H = 0.5; // пауза между турами в одном городе, часы

export const maxPeople = (t: Tour) => t.maxGroup;

export function getVariant(t: Tour, variantId?: string) {
  return t.variants.find((v) => v.id === variantId) ?? t.variants[0];
}

/** Итоговая цена тура для группы (€): «с человека» для малых групп, иначе фиксированная. */
export function priceFor(t: Tour, variantId: string | undefined, people: number) {
  const { perPerson, fixed } = getVariant(t, variantId).pricing;
  return perPerson && people <= perPerson.upTo ? people * perPerson.price : fixed;
}

/** Цена «от» для карточки: самый дешёвый вариант для минимальной группы. */
export const fromPrice = (t: Tour) => Math.min(...t.variants.map((v) => priceFor(t, v.id, MIN_PEOPLE)));

/** Строки тарифа: «2–3 persone: €40 a persona (€80 · €120)», «4–25 persone: €160 prezzo fisso». */
export function pricingLines(t: Tour, v: Variant, lang: Lang): string[] {
  const tr = getT(lang);
  const max = maxPeople(t);
  const range = (a: number, b: number) => (a === b ? `${a}` : `${a}–${b}`);
  const lines: string[] = [];
  let from = MIN_PEOPLE;
  if (v.pricing.perPerson) {
    const { upTo, price } = v.pricing.perPerson;
    const totals = Array.from({ length: upTo - MIN_PEOPLE + 1 }, (_, i) => `€${(MIN_PEOPLE + i) * price}`).join(" · ");
    lines.push(`${range(MIN_PEOPLE, upTo)} ${tr("price.people")}: €${price} ${tr("price.perPerson")} (${totals})`);
    from = upTo + 1;
  }
  lines.push(`${range(from, max)} ${tr("price.people")}: €${v.pricing.fixed} ${tr("price.fixed")}`);
  return lines;
}

/* ---------- форматирование ---------- */

const num = (n: number, lang: Lang) => String(n).replace(".", lang === "en" ? "." : ",");

export function durationLabel(d: Tour["duration"], lang: Lang) {
  const range = d.max ? `${num(d.min, lang)} – ${num(d.max, lang)}` : num(d.min, lang);
  return `${range} ${lang === "uk" ? "год" : "h"}`;
}

/** Длительность одного варианта: «1,5 h». */
export const hoursLabel = (h: number, lang: Lang) => `${num(h, lang)} ${lang === "uk" ? "год" : "h"}`;

export const stopLabel = (s: Stop, lang: Lang) => (typeof s === "string" ? s : s[lang]);

export function moneyPerPerson(n: number, lang: Lang) {
  const v = n.toFixed(2);
  return lang === "en" ? `€${v}` : `${v.replace(".", ",")} €`;
}
