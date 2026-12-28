import type { Locale } from '../routes';

export const GREENCOIN_BITCOINTALK_URL = 'https://bitcointalk.org/index.php?topic=54222.0';
export const OBYTE_EMERALD_URL =
  'https://asset.obyte.app/#!/assets/2z36V1HUNmvFedu9PH0I3SzCd+TjOhXZCijrIYWbA5w=';
export const OBYTE_CHARM_URL =
  'https://asset.obyte.app/#!/assets/oF9wmH31QDL~2FVXppOJ9mHISrvcdJQ1rqU+Jv8GRQH84=';

export interface PreHistoryContent {
  title: string;
  heading: string;
  milestoneBadge: string;
  item2011: {
    title: string;
    body: string;
    li1: string;
    greencoinLabel: string;
    greencoinBody: string;
    greencoinLink: string;
  };
  itemAltcoins: {
    title: string;
    intro: string;
    nxtLabel: string;
    nxtBody: string;
    nemLabel: string;
    nemBody: string;
    horizonLabel: string;
    horizonBody: string;
  };
  itemIota: {
    title: string;
    p1Before: string;
    p1Strong: string;
    p1After: string;
    p2: string;
  };
  itemInnovation: {
    title: string;
    curtlyLabel: string;
    curtlyBody: string;
    byteballLabel: string;
    byteballBeforeEmerald: string;
    byteballBetween: string;
    byteballAfterCharm: string;
  };
  itemSpace: {
    title: string;
    p1Lead: string;
    p1Body: string;
    p2: string;
    bullets: {
      b1Before: string;
      b1Strong: string;
      b1After: string;
      b2: string;
      b3: string;
      b4: string;
      b5Before: string;
      b5Strong: string;
      b5After: string;
      b6Before: string;
      b6Strong: string;
      b6After: string;
      b7Quote: string;
      b7After: string;
      b8Before: string;
      b8Strong: string;
      b8After: string;
    };
  };
  itemStellar: {
    title: string;
    pBefore: string;
    pStrong: string;
    pAfter: string;
    zsozsoLabel: string;
    zsozsoBody: string;
    cyfLabel: string;
    cyfBody: string;
  };
  itemFutureTitle: string;
}

export const PRE_HISTORY_CONTENT: Record<Locale, PreHistoryContent> = {
  en: {
    title: 'Zsozso-Pre-History',
    heading: 'Vortexledger History & Evolution',
    milestoneBadge: 'Milestone',
    item2011: {
      title: '2011: The Genesis and the Discovery of Bitcoin',
      body: 'After a trip to Switzerland I discovered Bitcoin. I suspected that something new would replace the attacked offshore solutions. As a family man living in Austria, I invested 3,000 EUR in Bitcoin and mining hardware to thoroughly understand the technology.',
      li1: 'I got to know Namecoin and Litecoin.',
      greencoinLabel: 'Greencoin:',
      greencoinBody: 'I started criticizing the waste of PoW (Proof of Work).',
      greencoinLink: 'Bitcointalk thread here.',
    },
    itemAltcoins: {
      title: 'NXT, NEM and Horizon (The Estonian Experiment)',
      intro: 'I participated in the first 100% Greencoin (PoS) projects:',
      nxtLabel: 'NXT:',
      nxtBody: 'The birth of a great community, from which a thousand small coins branched off.',
      nemLabel: 'NEM (New Economy Movement):',
      nemBody: 'I later rotated my significant stake into IOTA.',
      horizonLabel: 'Horizon (NXT clone):',
      horizonBody:
        "I ran my own node in the Estonian state's blockchain-based notary experiment (5% stake).",
    },
    itemIota: {
      title: 'IOTA Founding Era – The Foundations of M2M',
      p1Before:
        'I was one of the founding members of the IOTA Foundation (IF) (as ifinta) alongside partners such as ',
      p1Strong: 'Microsoft, Deutsche Bank, Porsche, VW and Bosch',
      p1After: '.',
      p2: 'This project was meant to become the payment instrument for robots and drones (DAG technology). Although I later left, I keep a unique technical backup of the early years. This is where my vision of the machine-to-machine economy crystallized.',
    },
    itemInnovation: {
      title: 'Curtly, Byteball and the First RWA Tokens',
      curtlyLabel: 'Curtly:',
      curtlyBody: 'The idea of a "short" blockchain — don\'t store the whole thing, only the last year.',
      byteballLabel: 'Byteball (OByte):',
      byteballBeforeEmerald: 'Here I issued ',
      byteballBetween: ', one of the first RWA (Real World Asset) backed tokens, and ',
      byteballAfterCharm: ' for online auction houses.',
    },
    itemSpace: {
      title: 'Vortexledger: 3+D, NASA and Titan – the Foundations of LIFE',
      p1Lead: 'Vortexledger',
      p1Body:
        " (the first post is still up on LinkedIn — yet another critique of Bitcoin). This is MONEY :) so it stays at the level of a general equivalent, while I argue that barter trade was better. I wrote 50,000 years — a bit of an exaggeration, but that's what came to mind, and we don't really know when humanity began or when money-based payment started. The principle is what matters. With today's technology and as many tickers as exist, reforming barter trade may be feasible. ZSOZSO is a step in that direction — my second attempt at a distributed central bank (CYBERFORINT distributed minting/burning), One use payment system (the development), Multi use payment system (for the support and more).",
      p2: "This is where I realized the payment system of life on Earth and possibly on Saturn's moon Titan. Water as a medium of exchange. An atmosphere of Oxygen (aerobic life, with anaerobic bacteria as a footnote) or Methane (anaerobic life? civilization?).",
      bullets: {
        b1Before: 'I delved into the significance of 3+D in the context of outer space. I forked OpenSCAD: ',
        b1Strong: 'OpenSC4D',
        b1After:
          '. An explanation for Saturn\'s ring system could be the intersection plane of two 3D spaces. Two worlds meeting? The gateway? Interesting possibilities that explain a few "little things" about our lives.',
        b2: 'I realized that in 4D our Earth might look different — we simply have no information about a lot of things yet. Gravity. Dark matter… What happens to a photon when it stops? Or does it run forever, making it a perpetual motion particle? A flood of questions arose in me.',
        b3: 'Speaking of supernovae, black holes… What if during a supernova the star\'s 3D space "punctures" in a new direction, and a new 3D space is born there (with a big bang)? Could multiple universes exist?',
        b4: 'I fantasized about what would happen if we pushed a 4D rod (rivet) through into another 3D space. What would they see there? A sphere growing larger and larger out of nothing… The many pebbles around Saturn?',
        b5Before: 'I noted on X that life might be found in the ',
        b5Strong: 'upper atmosphere of Venus',
        b5After:
          ' — and a probe flew there and measured it. Days later I got the measurement results in a NASA article and other papers. There are signs of life.',
        b6Before: 'I posted that life in other star systems could be searched for based on the ',
        b6Strong: 'Kuiper Belt',
        b6After:
          ", since somewhere between there and the star there must be a planet where water flows — and shortly after, an international research effort was launched. Some journalists tried to reach me on LinkedIn, Bill Gates briefly followed me there — to many people's surprise.",
        b7Quote: '"2019/2020 Happy New Year for anaerob bacterias!"',
        b7After:
          ' — My post on multiple social media platforms, which many people understood. Bill Gates pulled out (?) his book on "decarbonization". Great. They\'ll solve global warming. The Covid era arrived.',
        b8Before: 'Just recently I learned that ',
        b8Strong: 'NASA is planning a robot landing on Titan',
        b8After:
          " :D Good luck. Let's hope they don't end up like Icarus :D and we like the builders of the Tower of Babel :D",
      },
    },
    itemStellar: {
      title: 'Present: Stellar Soroban & ZSOZSO',
      pBefore: 'I found the Stellar network to be the most suitable for realizing my ',
      pStrong: 'Distributed Central Bank',
      pAfter:
        ' vision. Currently I develop Rust-based Soroban smart contracts and PWA apps (Dioxus, GUNdb).',
      zsozsoLabel: 'ZSOZSO (Zs):',
      zsozsoBody: 'Utility token for development.',
      cyfLabel: 'CYBERFORINT (CYF):',
      cyfBody: 'Test of a new type of distributed currency technology.',
    },
    itemFutureTitle:
      'The Future: ZSOZSO on other blockchains too, such as Cardano/ADA (through Midnight Network!), PI!, IOTA!? (check in progress), ...',
  },
  hu: {
    title: 'Zsozso-Előtörténet',
    heading: 'Vortexledger történet és fejlődés',
    milestoneBadge: 'Mérföldkő',
    item2011: {
      title: '2011: A Genesis és a Bitcoin felismerése',
      body: 'Egy svájci út után találtam rá a Bitcoinra. Sejtettem, hogy a támadott offshore megoldásokat valami új váltja fel. Ausztriában élő családfőként 3000 EUR-t fektettem Bitcoinba és bányászgépekbe, hogy alaposan megismerjem a technikát.',
      li1: 'Megismertem a Namecoin-t és a Litecoin-t.',
      greencoinLabel: 'Greencoin:',
      greencoinBody: 'Elkezdtem kritizálni a PoW (Proof of Work) pazarlását.',
      greencoinLink: 'Bitcointalk thread itt.',
    },
    itemAltcoins: {
      title: 'NXT, NEM és a Horizon (Az észt kísérlet)',
      intro: 'Részt vettem az első 100% Greencoin (PoS) projektekben:',
      nxtLabel: 'NXT:',
      nxtBody: 'Egy nagyszerű közösség születése, amiből ezer kis coin ágazott el.',
      nemLabel: 'NEM (New Economy Movement):',
      nemBody: 'Meghatározó stake-emet később IOTA-ba forgattam.',
      horizonLabel: 'Horizon (NXT klón):',
      horizonBody:
        'Saját node-ot futtattam az észt állam blockchain-alapú jegyzői kísérletében (5% stake).',
    },
    itemIota: {
      title: 'IOTA Founding Era - Az M2M alapjai',
      p1Before:
        'Az IOTA Foundation (IF) egyik alapító tagja voltam (ifinta néven) olyan partnerek mellett, mint a ',
      p1Strong: 'Microsoft, Deutsche Bank, Porsche, VW és a Bosch',
      p1After: '.',
      p2: 'Ez a projekt a robotok és drónok fizetési eszköze lett volna (DAG technológia). Bár később kiléptem belőle, az indulási évekről egyedi technikai backup-ot őrzök. Itt kristályosodott ki a jövőképem a gép-gép közötti gazdaságról.',
    },
    itemInnovation: {
      title: 'Curtly, Byteball és az első RWA tokenek',
      curtlyLabel: 'Curtly:',
      curtlyBody: 'A "kurta" blokklánc ötlete – ne tároljuk az egészet, csak az utolsó egy évet.',
      byteballLabel: 'Byteball (OByte):',
      byteballBeforeEmerald: 'Itt bocsátottam ki az ',
      byteballBetween: '-ot, az egyik első RWA (Real World Asset) fedezetű tokent, és a ',
      byteballAfterCharm: '-ot az online aukciósházak számára.',
    },
    itemSpace: {
      title: 'Vortexledger: 3+D, NASA és a Titán - az ÉLET alapjai',
      p1Lead: 'Vortexledger',
      p1Body:
        ' (LinkedIn-en fenn az első poszt – egy újabb kritikája a Bitcoinnak). Ez PÉNZ :) tehát marad az általános egyenértékes szintjén, míg azt állítom, hogy a cserekereskedelem jobb volt. 50.000 évet írtam, az picit túlzás, de ez jött akkor az eszembe – úgysem tudjuk, mikortól van emberiség és mikortól van pénzfizetés. Az elv a lényeges. A mai technikával és ennyi tickerrel, mint ami létezik, megoldható lehet a cserekereskedelem reformja. A ZSOZSO egy lépés efelé – az elosztott jegybankra tett második kísérletem (CYBERFORINT elosztott kibocsátása/égetése), One use payment system (the development), Multi use payment system (for the support and more).',
      p2: 'Itt rádöbbenek az élet fizetési rendszerére a Földön és esetlegesen a Szaturnusz Titán nevű holdján. A víz mint fizetési eszköz. Oxigén (aerob élet, anaerob bacik mutatóba) vagy Metán (anaerob élet? civilizáció?) légkörrel.',
      bullets: {
        b1Before: 'Beleérzek a 3+D jelentőségébe a világűr kapcsán. Forkolom az OpenSCAD-ot: ',
        b1Strong: 'OpenSC4D',
        b1After:
          '. A Szaturnusz gyűrűrendszerének egy magyarázata lehet két 3D tér metszési síkja. Két világ találkozik? A gateway? Érdekes lehetőségek, magyaráznak pár „apróságot" életünkből.',
        b2: 'Rádöbbenek, hogy 4D-ben a Földünk is nézhet ki másképp – egyáltalán nincs információnk még egy rakat dologról. Gravitáció. Sötét anyag… Mi lesz a fotonnal, ha megáll? Vagy örökké szalad tovább, tehát örökmozgó ez a részecske? Kérdésözön keletkezik bennem.',
        b3: 'Apropó szupernóva, fekete lyuk… Mi van, ha szupernóva esetén a csillag 3D tere „kilyukad" egy új irányban, és ott egy (ősrobbanással) új 3D tér születik? Több univerzum lehetséges?',
        b4: 'Fantáziálok arról, hogy mi lenne, ha egy 4D-s rudat (szegecset) átdugnánk egy másik 3D térbe. Ott mit látnának? Egy gömb nőne ott egyre nagyobbra a semmiből… A sok kavicska a Szaturnusz körül?',
        b5Before: 'Megjegyzem az X-en, hogy az élet megtalálható lehet a ',
        b5Strong: 'Vénusz magaslégkörében',
        b5After:
          ' – és arra repül egy szonda és meg is méri. Kapom pár nap múlva a mérési eredményt egy NASA-cikkben és más újságokban. Van jel az életre.',
        b6Before: 'Posztolom, hogy lehetne az életet más csillagrendszerekben a ',
        b6Strong: 'Kuiper-öv',
        b6After:
          ' alapján keresni, merthogy valahol a csillagig csak van olyan bolygó, ahol víz folyik – és indul kicsit később minderre egy nemzetközi kutatás. Egyes újságírók próbálnak elérni LinkedIn-en, Bill Gates rövid ideig követőm ott – sokak megdöbbenésére.',
        b7Quote: '„2019/2020 Happy New Year for anaerob bacterias!"',
        b7After:
          ' – Posztom több szociális médián, amit meg is értenek sokan. Bill Gates előhúzza (?) könyvét a „dekarbonizációról". Örülök. Megoldják a felmelegedést. A Covid-os idők jönnek.',
        b8Before: 'A napokban értesültem, hogy a ',
        b8Strong: 'NASA tervez leszállást robottal a Titánon',
        b8After:
          ' :D Sok sikert. Nehogy úgy járjanak, mint Ikarosz :D mi meg mint a Bábel tornyának építői :D',
      },
    },
    itemStellar: {
      title: 'Jelen: Stellar Soroban & ZSOZSO',
      pBefore: 'A Stellar hálózatot találtam a legalkalmasabbnak az ',
      pStrong: 'Elosztott Jegybank',
      pAfter:
        ' vízióm megvalósítására. Jelenleg Rust-alapú Soroban smart contract-okat és PWA appokat fejlesztek (Dioxus, GUNdb).',
      zsozsoLabel: 'ZSOZSO (Zs):',
      zsozsoBody: 'Utility token a fejlesztéshez.',
      cyfLabel: 'CYBERFORINT (CYF):',
      cyfBody: 'Az új típusú elosztott deviza-technológia tesztje.',
    },
    itemFutureTitle:
      'A jövő: ZSOZSO más blockláncokon is, mint például az Cardano/ADA (a Midnight Network-ön keresztül), PI!, IOTA!? (ellenőrzés alatt), ...',
  },
  de: {
    title: 'Zsozso-Vorgeschichte',
    heading: 'Vortexledger — Geschichte & Entwicklung',
    milestoneBadge: 'Meilenstein',
    item2011: {
      title: '2011: Die Genesis und die Entdeckung von Bitcoin',
      body: 'Nach einer Reise in die Schweiz entdeckte ich Bitcoin. Ich ahnte, dass etwas Neues die unter Druck geratenen Offshore-Lösungen ersetzen würde. Als in Österreich lebender Familienvater investierte ich 3.000 EUR in Bitcoin und Mining-Hardware, um die Technologie gründlich zu verstehen.',
      li1: 'Ich lernte Namecoin und Litecoin kennen.',
      greencoinLabel: 'Greencoin:',
      greencoinBody: 'Ich begann, die Verschwendung von PoW (Proof of Work) zu kritisieren.',
      greencoinLink: 'Bitcointalk-Thread hier.',
    },
    itemAltcoins: {
      title: 'NXT, NEM und Horizon (Das estnische Experiment)',
      intro: 'Ich beteiligte mich an den ersten 100-%-Greencoin-(PoS)-Projekten:',
      nxtLabel: 'NXT:',
      nxtBody: 'Die Geburt einer großartigen Community, aus der tausend kleine Coins hervorgingen.',
      nemLabel: 'NEM (New Economy Movement):',
      nemBody: 'Meinen bedeutenden Anteil schichtete ich später in IOTA um.',
      horizonLabel: 'Horizon (NXT-Klon):',
      horizonBody:
        'Ich betrieb meinen eigenen Node im blockchainbasierten Notariatsexperiment des estnischen Staates (5 % Anteil).',
    },
    itemIota: {
      title: 'IOTA-Gründungsära – Die Grundlagen von M2M',
      p1Before:
        'Ich war eines der Gründungsmitglieder der IOTA Foundation (IF) (als ifinta) an der Seite von Partnern wie ',
      p1Strong: 'Microsoft, Deutsche Bank, Porsche, VW und Bosch',
      p1After: '.',
      p2: 'Dieses Projekt sollte das Zahlungsmittel für Roboter und Drohnen werden (DAG-Technologie). Obwohl ich später ausschied, bewahre ich ein einzigartiges technisches Backup der frühen Jahre auf. Hier kristallisierte sich meine Vision der Machine-to-Machine-Ökonomie heraus.',
    },
    itemInnovation: {
      title: 'Curtly, Byteball und die ersten RWA-Token',
      curtlyLabel: 'Curtly:',
      curtlyBody: 'Die Idee einer „kurzen“ Blockchain — nicht alles speichern, sondern nur das letzte Jahr.',
      byteballLabel: 'Byteball (OByte):',
      byteballBeforeEmerald: 'Hier gab ich ',
      byteballBetween: ' aus, einen der ersten RWA-gedeckten (Real World Asset) Token, sowie ',
      byteballAfterCharm: ' für Online-Auktionshäuser.',
    },
    itemSpace: {
      title: 'Vortexledger: 3+D, NASA und Titan – die Grundlagen des LEBENS',
      p1Lead: 'Vortexledger',
      p1Body:
        ' (der erste Beitrag ist noch auf LinkedIn online — eine weitere Kritik an Bitcoin). Das ist GELD :), bleibt also auf der Ebene eines allgemeinen Äquivalents, während ich argumentiere, dass der Tauschhandel besser war. Ich schrieb 50.000 Jahre — etwas übertrieben, aber das fiel mir damals ein, und wir wissen ohnehin nicht wirklich, wann die Menschheit oder das Geldzahlen begann. Das Prinzip ist entscheidend. Mit der heutigen Technologie und so vielen Tickern, wie es sie gibt, könnte eine Reform des Tauschhandels machbar sein. ZSOZSO ist ein Schritt in diese Richtung — mein zweiter Versuch einer verteilten Zentralbank (verteiltes Prägen/Verbrennen von CYBERFORINT), Einweg-Zahlungssystem (die Entwicklung), Mehrweg-Zahlungssystem (für Support und mehr).',
      p2: 'Hier wurde mir das Zahlungssystem des Lebens auf der Erde und möglicherweise auf dem Saturnmond Titan bewusst. Wasser als Tauschmittel. Eine Atmosphäre aus Sauerstoff (aerobes Leben, anaerobe Bakterien als Randnotiz) oder Methan (anaerobes Leben? Zivilisation?).',
      bullets: {
        b1Before: 'Ich vertiefte mich in die Bedeutung von 3+D im Zusammenhang mit dem Weltraum. Ich forkte OpenSCAD: ',
        b1Strong: 'OpenSC4D',
        b1After:
          '. Eine Erklärung für das Ringsystem des Saturn könnte die Schnittebene zweier 3D-Räume sein. Zwei Welten treffen aufeinander? Das Portal? Interessante Möglichkeiten, die einige „Kleinigkeiten“ unseres Lebens erklären.',
        b2: 'Mir wurde klar, dass unsere Erde in 4D anders aussehen könnte — wir haben über vieles einfach noch keine Informationen. Schwerkraft. Dunkle Materie… Was geschieht mit einem Photon, wenn es anhält? Oder läuft es ewig weiter und ist ein Perpetuum-mobile-Teilchen? Eine Flut von Fragen tauchte in mir auf.',
        b3: 'Apropos Supernovae, Schwarze Löcher… Was wäre, wenn sich bei einer Supernova der 3D-Raum des Sterns in eine neue Richtung „durchsticht“ und dort (mit einem Urknall) ein neuer 3D-Raum entsteht? Könnten mehrere Universen existieren?',
        b4: 'Ich fantasierte darüber, was geschähe, wenn wir eine 4D-Stange (Niete) in einen anderen 3D-Raum steckten. Was würde man dort sehen? Eine Kugel, die aus dem Nichts immer größer wird… Die vielen Steinchen rund um den Saturn?',
        b5Before: 'Ich merkte auf X an, dass Leben in der ',
        b5Strong: 'oberen Atmosphäre der Venus',
        b5After:
          ' zu finden sein könnte — und eine Sonde flog dorthin und maß es. Tage später erhielt ich die Messergebnisse in einem NASA-Artikel und anderen Berichten. Es gibt Hinweise auf Leben.',
        b6Before: 'Ich postete, dass man Leben in anderen Sternsystemen anhand des ',
        b6Strong: 'Kuipergürtels',
        b6After:
          ' suchen könnte, da es irgendwo zwischen dort und dem Stern einen Planeten geben muss, auf dem Wasser fließt — und kurz darauf startete eine internationale Forschung. Einige Journalisten versuchten mich auf LinkedIn zu erreichen, Bill Gates folgte mir dort kurzzeitig — zum Erstaunen vieler.',
        b7Quote: '„2019/2020 Happy New Year for anaerob bacterias!“',
        b7After:
          ' — Mein Beitrag auf mehreren sozialen Plattformen, den viele verstanden. Bill Gates zog (?) sein Buch über „Dekarbonisierung“ hervor. Großartig. Sie lösen die Erderwärmung. Die Covid-Zeit brach an.',
        b8Before: 'Erst kürzlich erfuhr ich, dass die ',
        b8Strong: 'NASA eine Roboterlandung auf dem Titan plant',
        b8After:
          ' :D Viel Glück. Hoffentlich enden sie nicht wie Ikarus :D und wir nicht wie die Erbauer des Turms zu Babel :D',
      },
    },
    itemStellar: {
      title: 'Gegenwart: Stellar Soroban & ZSOZSO',
      pBefore: 'Das Stellar-Netzwerk erwies sich für mich als am besten geeignet, um meine Vision einer ',
      pStrong: 'Verteilten Zentralbank',
      pAfter:
        ' umzusetzen. Derzeit entwickle ich Rust-basierte Soroban-Smart-Contracts und PWA-Apps (Dioxus, GUNdb).',
      zsozsoLabel: 'ZSOZSO (Zs):',
      zsozsoBody: 'Utility-Token für die Entwicklung.',
      cyfLabel: 'CYBERFORINT (CYF):',
      cyfBody: 'Test einer neuen Art verteilter Währungstechnologie.',
    },
    itemFutureTitle:
      'Die Zukunft: ZSOZSO auch auf anderen Blockchains, wie Cardano/ADA (über das Midnight Network!), PI!, IOTA!? (Prüfung läuft), ...',
  },
  es: {
    title: 'Zsozso-Prehistoria',
    heading: 'Vortexledger — Historia y evolución',
    milestoneBadge: 'Hito',
    item2011: {
      title: '2011: La Génesis y el descubrimiento de Bitcoin',
      body: 'Tras un viaje a Suiza descubrí Bitcoin. Sospeché que algo nuevo reemplazaría a las soluciones offshore atacadas. Como padre de familia viviendo en Austria, invertí 3.000 EUR en Bitcoin y hardware de minería para comprender a fondo la tecnología.',
      li1: 'Conocí Namecoin y Litecoin.',
      greencoinLabel: 'Greencoin:',
      greencoinBody: 'Empecé a criticar el despilfarro de PoW (Proof of Work).',
      greencoinLink: 'Hilo en Bitcointalk aquí.',
    },
    itemAltcoins: {
      title: 'NXT, NEM y Horizon (El experimento estonio)',
      intro: 'Participé en los primeros proyectos 100 % Greencoin (PoS):',
      nxtLabel: 'NXT:',
      nxtBody: 'El nacimiento de una gran comunidad, de la que surgieron mil pequeñas monedas.',
      nemLabel: 'NEM (New Economy Movement):',
      nemBody: 'Más tarde roté mi importante participación hacia IOTA.',
      horizonLabel: 'Horizon (clon de NXT):',
      horizonBody:
        'Operé mi propio nodo en el experimento notarial basado en blockchain del Estado estonio (5 % de participación).',
    },
    itemIota: {
      title: 'Era fundacional de IOTA – Los cimientos del M2M',
      p1Before:
        'Fui uno de los miembros fundadores de la IOTA Foundation (IF) (como ifinta) junto a socios como ',
      p1Strong: 'Microsoft, Deutsche Bank, Porsche, VW y Bosch',
      p1After: '.',
      p2: 'Este proyecto estaba destinado a convertirse en el instrumento de pago para robots y drones (tecnología DAG). Aunque más tarde salí, conservo una copia de seguridad técnica única de los primeros años. Aquí cristalizó mi visión de la economía máquina a máquina.',
    },
    itemInnovation: {
      title: 'Curtly, Byteball y los primeros tokens RWA',
      curtlyLabel: 'Curtly:',
      curtlyBody: 'La idea de una blockchain «corta» — no almacenar todo, solo el último año.',
      byteballLabel: 'Byteball (OByte):',
      byteballBeforeEmerald: 'Aquí emití ',
      byteballBetween: ', uno de los primeros tokens respaldados por RWA (Real World Asset), y ',
      byteballAfterCharm: ' para casas de subastas en línea.',
    },
    itemSpace: {
      title: 'Vortexledger: 3+D, NASA y Titán – los cimientos de la VIDA',
      p1Lead: 'Vortexledger',
      p1Body:
        ' (la primera publicación sigue en LinkedIn — otra crítica más a Bitcoin). Esto es DINERO :), así que se mantiene al nivel de un equivalente general, mientras yo sostengo que el trueque era mejor. Escribí 50.000 años — un poco exagerado, pero fue lo que me vino a la mente, y realmente no sabemos cuándo comenzó la humanidad ni los pagos con dinero. El principio es lo que importa. Con la tecnología actual y tantos tickers como existen, reformar el trueque puede ser viable. ZSOZSO es un paso en esa dirección — mi segundo intento de banco central distribuido (emisión/quema distribuida de CYBERFORINT), sistema de pago de un solo uso (el desarrollo), sistema de pago multiuso (para el soporte y más).',
      p2: 'Aquí comprendí el sistema de pago de la vida en la Tierra y posiblemente en Titán, la luna de Saturno. El agua como medio de intercambio. Una atmósfera de oxígeno (vida aeróbica, con bacterias anaeróbicas como nota al pie) o de metano (¿vida anaeróbica? ¿civilización?).',
      bullets: {
        b1Before: 'Profundicé en la importancia de 3+D en el contexto del espacio exterior. Hice un fork de OpenSCAD: ',
        b1Strong: 'OpenSC4D',
        b1After:
          '. Una explicación para el sistema de anillos de Saturno podría ser el plano de intersección de dos espacios 3D. ¿Dos mundos encontrándose? ¿El portal? Posibilidades interesantes que explican algunas «pequeñas cosas» de nuestras vidas.',
        b2: 'Me di cuenta de que en 4D nuestra Tierra podría verse diferente — simplemente aún no tenemos información sobre muchísimas cosas. Gravedad. Materia oscura… ¿Qué ocurre con un fotón cuando se detiene? ¿O corre para siempre, convirtiéndolo en una partícula de movimiento perpetuo? Surgió en mí un torrente de preguntas.',
        b3: 'Hablando de supernovas y agujeros negros… ¿Y si durante una supernova el espacio 3D de la estrella se «perfora» en una nueva dirección y allí nace un nuevo espacio 3D (con un Big Bang)? ¿Podrían existir múltiples universos?',
        b4: 'Imaginé qué pasaría si empujáramos una varilla (remache) 4D hacia otro espacio 3D. ¿Qué verían allí? Una esfera creciendo cada vez más desde la nada… ¿Los muchos guijarros alrededor de Saturno?',
        b5Before: 'Señalé en X que podría encontrarse vida en la ',
        b5Strong: 'atmósfera superior de Venus',
        b5After:
          ' — y una sonda voló hasta allí y lo midió. Días después recibí los resultados en un artículo de la NASA y otras publicaciones. Hay indicios de vida.',
        b6Before: 'Publiqué que se podría buscar vida en otros sistemas estelares a partir del ',
        b6Strong: 'cinturón de Kuiper',
        b6After:
          ', ya que en algún punto entre allí y la estrella debe haber un planeta donde fluya agua — y poco después se lanzó un esfuerzo internacional de investigación. Algunos periodistas intentaron contactarme en LinkedIn y Bill Gates me siguió brevemente allí — para sorpresa de muchos.',
        b7Quote: '«2019/2020 Happy New Year for anaerob bacterias!»',
        b7After:
          ' — Mi publicación en varias redes sociales, que muchos comprendieron. Bill Gates sacó (?) su libro sobre la «descarbonización». Genial. Resolverán el calentamiento global. Llegó la era del Covid.',
        b8Before: 'Recientemente supe que la ',
        b8Strong: 'NASA planea un aterrizaje robótico en Titán',
        b8After:
          ' :D Buena suerte. Esperemos que no acaben como Ícaro :D y nosotros como los constructores de la Torre de Babel :D',
      },
    },
    itemStellar: {
      title: 'Presente: Stellar Soroban & ZSOZSO',
      pBefore: 'Encontré que la red Stellar es la más adecuada para hacer realidad mi visión de ',
      pStrong: 'Banco Central Distribuido',
      pAfter:
        '. Actualmente desarrollo contratos inteligentes Soroban en Rust y aplicaciones PWA (Dioxus, GUNdb).',
      zsozsoLabel: 'ZSOZSO (Zs):',
      zsozsoBody: 'Token de utilidad para el desarrollo.',
      cyfLabel: 'CYBERFORINT (CYF):',
      cyfBody: 'Prueba de un nuevo tipo de tecnología monetaria distribuida.',
    },
    itemFutureTitle:
      'El futuro: ZSOZSO también en otras blockchains, como Cardano/ADA (¡a través de Midnight Network!), PI!, IOTA!? (verificación en curso), ...',
  },
  fr: {
    title: 'Zsozso-Préhistoire',
    heading: 'Vortexledger — Histoire et évolution',
    milestoneBadge: 'Jalon',
    item2011: {
      title: '2011 : La Genèse et la découverte du Bitcoin',
      body: 'Après un voyage en Suisse, j’ai découvert Bitcoin. J’ai pressenti que quelque chose de nouveau remplacerait les solutions offshore attaquées. Père de famille vivant en Autriche, j’ai investi 3 000 EUR dans Bitcoin et du matériel de minage afin de comprendre la technologie en profondeur.',
      li1: 'J’ai découvert Namecoin et Litecoin.',
      greencoinLabel: 'Greencoin :',
      greencoinBody: 'J’ai commencé à critiquer le gaspillage du PoW (Proof of Work).',
      greencoinLink: 'Fil Bitcointalk ici.',
    },
    itemAltcoins: {
      title: 'NXT, NEM et Horizon (L’expérience estonienne)',
      intro: 'J’ai participé aux premiers projets 100 % Greencoin (PoS) :',
      nxtLabel: 'NXT :',
      nxtBody: 'La naissance d’une formidable communauté, dont sont nés un millier de petits coins.',
      nemLabel: 'NEM (New Economy Movement) :',
      nemBody: 'J’ai ensuite transféré ma participation importante vers IOTA.',
      horizonLabel: 'Horizon (clone de NXT) :',
      horizonBody:
        'J’ai exploité mon propre nœud dans l’expérience notariale sur blockchain de l’État estonien (5 % de participation).',
    },
    itemIota: {
      title: 'Ère fondatrice d’IOTA – Les bases du M2M',
      p1Before:
        'J’ai été l’un des membres fondateurs de l’IOTA Foundation (IF) (sous le nom d’ifinta) aux côtés de partenaires tels que ',
      p1Strong: 'Microsoft, Deutsche Bank, Porsche, VW et Bosch',
      p1After: '.',
      p2: 'Ce projet devait devenir l’instrument de paiement des robots et des drones (technologie DAG). Bien que je l’aie quitté par la suite, je conserve une sauvegarde technique unique des premières années. C’est là que s’est cristallisée ma vision de l’économie machine-à-machine.',
    },
    itemInnovation: {
      title: 'Curtly, Byteball et les premiers jetons RWA',
      curtlyLabel: 'Curtly :',
      curtlyBody: 'L’idée d’une blockchain « courte » — ne pas tout stocker, seulement la dernière année.',
      byteballLabel: 'Byteball (OByte) :',
      byteballBeforeEmerald: 'J’y ai émis ',
      byteballBetween: ', l’un des premiers jetons adossés à des actifs réels (RWA), et ',
      byteballAfterCharm: ' pour les maisons de ventes aux enchères en ligne.',
    },
    itemSpace: {
      title: 'Vortexledger : 3+D, la NASA et Titan – les fondements de la VIE',
      p1Lead: 'Vortexledger',
      p1Body:
        ' (le premier message est toujours en ligne sur LinkedIn — une nouvelle critique du Bitcoin). C’est de l’ARGENT :), donc cela reste au niveau d’un équivalent général, tandis que je soutiens que le troc était meilleur. J’ai écrit 50 000 ans — un peu exagéré, mais c’est ce qui m’est venu à l’esprit, et nous ne savons pas vraiment quand l’humanité ni les paiements monétaires ont commencé. C’est le principe qui compte. Avec la technologie actuelle et autant de tickers qu’il en existe, réformer le troc pourrait être réalisable. ZSOZSO est un pas dans cette direction — ma deuxième tentative de banque centrale distribuée (émission/destruction distribuée de CYBERFORINT), système de paiement à usage unique (le développement), système de paiement multi-usage (pour le support et plus).',
      p2: 'C’est là que j’ai pris conscience du système de paiement de la vie sur Terre et peut-être sur Titan, la lune de Saturne. L’eau comme moyen d’échange. Une atmosphère d’oxygène (vie aérobie, avec les bactéries anaérobies en note de bas de page) ou de méthane (vie anaérobie ? civilisation ?).',
      bullets: {
        b1Before: 'J’ai approfondi l’importance de la 3+D dans le contexte de l’espace. J’ai forké OpenSCAD : ',
        b1Strong: 'OpenSC4D',
        b1After:
          '. Une explication du système d’anneaux de Saturne pourrait être le plan d’intersection de deux espaces 3D. Deux mondes qui se rencontrent ? Le portail ? Des pistes intéressantes qui expliquent quelques « petits détails » de nos vies.',
        b2: 'J’ai compris qu’en 4D notre Terre pourrait sembler différente — nous n’avons tout simplement aucune information sur une foule de choses. Gravité. Matière noire… Qu’advient-il d’un photon lorsqu’il s’arrête ? Ou court-il éternellement, telle une particule à mouvement perpétuel ? Un flot de questions a surgi en moi.',
        b3: 'À propos de supernovae, de trous noirs… Et si lors d’une supernova l’espace 3D de l’étoile se « perçait » dans une nouvelle direction et qu’un nouvel espace 3D y naissait (avec un Big Bang) ? Plusieurs univers pourraient-ils exister ?',
        b4: 'J’ai imaginé ce qui se passerait si l’on enfonçait une tige (rivet) 4D dans un autre espace 3D. Qu’y verrait-on ? Une sphère grandissant à partir de rien… Les nombreux cailloux autour de Saturne ?',
        b5Before: 'J’ai remarqué sur X que la vie pourrait se trouver dans la ',
        b5Strong: 'haute atmosphère de Vénus',
        b5After:
          ' — et une sonde s’y est rendue et l’a mesuré. Quelques jours plus tard, j’ai reçu les résultats dans un article de la NASA et d’autres publications. Il existe des indices de vie.',
        b6Before: 'J’ai publié qu’on pourrait rechercher la vie dans d’autres systèmes stellaires à partir de la ',
        b6Strong: 'ceinture de Kuiper',
        b6After:
          ', puisqu’entre celle-ci et l’étoile il doit exister une planète où l’eau coule — et peu après, une recherche internationale a été lancée. Certains journalistes ont tenté de me joindre sur LinkedIn, et Bill Gates m’y a brièvement suivi — à la surprise de beaucoup.',
        b7Quote: '« 2019/2020 Happy New Year for anaerob bacterias! »',
        b7After:
          ' — Mon message sur plusieurs réseaux sociaux, que beaucoup ont compris. Bill Gates a sorti (?) son livre sur la « décarbonation ». Formidable. Ils vont résoudre le réchauffement climatique. L’ère du Covid est arrivée.',
        b8Before: 'Tout récemment, j’ai appris que la ',
        b8Strong: 'NASA prévoit un atterrissage robotique sur Titan',
        b8After:
          ' :D Bonne chance. Espérons qu’ils ne finiront pas comme Icare :D et nous comme les bâtisseurs de la tour de Babel :D',
      },
    },
    itemStellar: {
      title: 'Présent : Stellar Soroban & ZSOZSO',
      pBefore: 'J’ai jugé le réseau Stellar le plus adapté pour concrétiser ma vision de ',
      pStrong: 'Banque Centrale Distribuée',
      pAfter:
        '. Je développe actuellement des smart contracts Soroban en Rust et des applications PWA (Dioxus, GUNdb).',
      zsozsoLabel: 'ZSOZSO (Zs) :',
      zsozsoBody: 'Jeton utilitaire pour le développement.',
      cyfLabel: 'CYBERFORINT (CYF) :',
      cyfBody: 'Test d’un nouveau type de technologie monétaire distribuée.',
    },
    itemFutureTitle:
      'L’avenir : ZSOZSO également sur d’autres blockchains, telles que Cardano/ADA (via Midnight Network !), PI !, IOTA !? (vérification en cours), ...',
  },
};
