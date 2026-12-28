import type { Locale } from '../routes';

export const ZSOZSO_EXPLORER_URL =
  'https://stellar.expert/explorer/public/asset/ZSOZSO-GDZKLEYJ54QUIEYE4DUUOCIJDUS7R5MDW5MCAB3XTUGPJ3C7SSZJRQUC';

export interface HomeSubItem {
  id: string;
  title: string;
  borderColor: string;
}

export interface HomeContent {
  title: string;
  heading: string;
  items: {
    intro: { title: string; body: string; whitepaperLink: string };
    pingvins: { title: string; beforeStrong: string; strong: string; afterStrong: string };
    devs: { title: string; beforeStrong: string; strong: string; afterStrong: string };
    roots: { title: string; body: string };
    foundation: { title: string; beforeStrong: string; strong: string; afterStrong: string; explorerLink: string };
    mnb: {
      badge: string;
      title: string;
      codeNameLabel: string;
      codeNameValue: string;
      architectLabel: string;
      architectValue: string;
      assetLabel: string;
      assetValue: string;
      philosophyLabel: string;
      philosophyValue: string;
      arch: {
        title: string;
        intro: string;
        backboneLabel: string;
        backboneBody: string;
        neogeneLabel: string;
        neogeneBody: string;
      };
      advantages: {
        title: string;
        geoLabel: string;
        geoBody: string;
        quantumLabel: string;
        quantumBody: string;
        liquidityLabel: string;
        liquidityBody: string;
      };
      phases: {
        title: string;
        step1Label: string;
        step1Body: string;
        step2Label: string;
        step2Body: string;
        step3Label: string;
        step3Body: string;
        step4Label: string;
        step4Body: string;
      };
      intent: {
        title: string;
        quote: string;
      };
    };
  };
}

export const HOME_CONTENT: Record<Locale, HomeContent> = {
  en: {
    title: 'Zsozso',
    heading: 'The Iceberg Protocol',
    items: {
      intro: {
        title: 'The Iceberg Protocol — Overview',
        body: 'Look beyond the surface. Build a stable future on a deep and secure MLM infrastructure on the Stellar blockchain.',
        whitepaperLink: 'The whitepaper',
      },
      pingvins: {
        title: '🐧 For Pingvins (Investors, traders)',
        beforeStrong: 'Choose an iceberg and mint/burn ',
        strong: 'CYBERFORINT (CYF)',
        afterStrong: '. Independent price movement, algorithmically protected value, and zero central manipulation.',
      },
      devs: {
        title: '🏗️ For Developers',
        beforeStrong: 'Utilize our framework for your own MLM projects. Secure messaging, N-level depth, and automated network management—powered by ',
        strong: 'ZSOZSO',
        afterStrong: '.',
      },
      roots: {
        title: "⚙️ For Root Nodes ('Central' Banks)",
        body: 'If you got independence: establish your own rules, mint/burn CYF, fine-tune your PID controllers, and lead your own financial ecosystem.',
      },
      foundation: {
        title: 'Everything starts with a stable foundation',
        beforeStrong: 'The fuel of the network is ',
        strong: 'ZSOZSO',
        afterStrong: '. Get it now and become part of an advanced MLM framework on Stellar.',
        explorerLink: 'View ZSOZSO on Explorer →',
      },
      mnb: {
        badge: 'New',
        title: '❄️ MNB4MNB: Executive Summary',
        codeNameLabel: 'Project Code Name:',
        codeNameValue:
          'Merlin Neogene Backbone 4 Minden Nemzeti Banknak (a Hungarian sentence, means: "for all National Banks" - for Nations without nuclear weapons, of course)',
        architectLabel: 'Lead Architect (Root):',
        architectValue: 'István Finta',
        assetLabel: 'Primary Asset:',
        assetValue: 'Cyberforint (CYF)',
        philosophyLabel: 'Core Philosophy:',
        philosophyValue:
          'A sovereign, distributed network infrastructure designed to mitigate international dependency and systemic risk.',
        arch: {
          title: '1. Architecture: The “Iceberg” Model',
          intro:
            'The system is built upon Distributed Ledger Technology (DLT), using the Antarctic “Iceberg Source” as both a symbolic and technical origin.',
          backboneLabel: 'The Backbone:',
          backboneBody:
            'A P2P (Peer-to-Peer) network based on a “Zero Trust” architecture. Every participant validates transactions, but no single entity holds absolute control.',
          neogeneLabel: 'The Neogene Layer:',
          neogeneBody:
            'The layer of timeless stability. Transactions are immutable—preserved like fossils within the ice—ensuring a permanent and unalterable record.',
        },
        advantages: {
          title: '2. Strategic Advantages for the Central Bank',
          geoLabel: 'Geopolitical Immunization:',
          geoBody:
            'By organizing the network from a South Polar Perspective (Azimuthal Projection), the system technically decouples from East-West geopolitical conflicts and centralized payment rails (e.g., SWIFT).',
          quantumLabel: 'Quantum-Resistant Foundations:',
          quantumBody:
            'Engineered with the precision of high-end industrial software, the codebase utilizes future-proof cryptographic algorithms.',
          liquidityLabel: 'Liquidity Flexibility:',
          liquidityBody:
            'The CYF (Cyberforint) acts not as a replacement for the fiat Forint, but as a “digital fuel” for the sovereign Backbone infrastructure.',
        },
        phases: {
          title: '3. Implementation Phases (Milestones)',
          step1Label: 'An “offer” to MNB:',
          step1Body:
            'Hungarian National Bank not accepted OUR first offer... But - we may give offers WORLDWIDE (!) from now an.',
          step2Label: 'Phase “Genesis” (The Root):',
          step2Body:
            'Activation of the Merlin Node at the Iceberg Source. Establishment of the network consensus rules.',
          step3Label: 'Phase “Connectivity”:',
          step3Body:
            'Onboarding domestic financial institutions and Central Banks as dedicated Node operators.',
          step4Label: 'Phase “Circulation”:',
          step4Body: 'Issuance of the first-generation Cyberforint (CYF) on the distributed ledger.',
        },
        intent: {
          title: '4. Statement of Intent (The Decentralized Root)',
          quote:
            '“Systemic stability is not derived from coercion, but from the mathematical integrity of the code. MNB4MNB does not seek to dominate the market; it seeks to provide the resilient backbone upon which a modern distributed economy can securely operate in the 21st century.”',
        },
      },
    },
  },
  hu: {
    title: 'Zsozso',
    heading: 'A Jéghegy Protokol',
    items: {
      intro: {
        title: 'A Jéghegy Protokol — Áttekintés',
        body: 'Ne csak a felszínt lásd. Építs stabil jövőt a Stellar blokklánc mély és biztonságos MLM infrastruktúráján.',
        whitepaperLink: 'Az un. whitepaper',
      },
      pingvins: {
        title: '🐧 Pingvineknek (befektetők, kereskedők)',
        beforeStrong: 'Válassz egy kedvednek való jéghegyet, és verj/égess ',
        strong: 'CYBERFORINT-ot (CYF)',
        afterStrong: '. Saját árfolyammozgás, algoritmus által védett érték, zéró központi manipuláció.',
      },
      devs: {
        title: '🏗️ Fejlesztőknek',
        beforeStrong: 'Használd a framework-ünket saját MLM projektjeidhez. Biztonságos üzenetküldés, tetszőleges szintű mélység és automatizált hálózatkezelés – ',
        strong: 'ZSOZSO',
        afterStrong: ' alapon.',
      },
      roots: {
        title: "⚙️ Jéghegy csúcsoknak ('Központi' bank szerep)",
        body: 'Ha függetlenedtél: alakíts ki saját szabályaidat, bocsájtass ki és vonj vissza CYF-et, állítsd be a PID szabályozókat, és vezesd a saját pénzügyi ökoszisztémádat.',
      },
      foundation: {
        title: 'Minden egy stabil alappal kezdődik',
        beforeStrong: 'A hálózat üzemanyaga a ',
        strong: 'ZSOZSO',
        afterStrong: '. Szerezd be most, és légy része a Stellar legmodernebb MLM keretrendszerének.',
        explorerLink: 'ZSOZSO asset megtekintése →',
      },
      mnb: {
        badge: 'Új',
        title: '❄️ MNB4MNB: Technikai Kivonat (Executive Summary)',
        codeNameLabel: 'Projekt kódneve:',
        codeNameValue:
          'Merlin Neogén Backbone 4 Minden Nemzeti Banknak (mindnek, amely népnek nincs szüksége nukleáris fegyverekre életéhez!)',
        architectLabel: 'Vezető fejlesztő (Root):',
        architectValue: 'István Finta',
        assetLabel: 'Elsődleges eszköz:',
        assetValue: 'Cyberforint (CYF)',
        philosophyLabel: 'Filozófiai alap:',
        philosophyValue:
          'Szuverén, elosztott hálózati gerinc a nemzetközi kitettség csökkentésére.',
        arch: {
          title: '1. Architektúra: A „Jéghegy” Modell',
          intro:
            'A rendszer nem egy központi adatbázisra, hanem egy elosztott főkönyvi technológiára (DLT) épül, amelynek az Antarktisz (Iceberg Source) a szimbolikus és technikai origója.',
          backboneLabel: 'Backbone (Gerinc):',
          backboneBody:
            'Egy P2P hálózat, amely „Zero Trust” alapú. Minden résztvevő hitelesít, de senki sem birtokolja a teljes igazságot egyedül.',
          neogeneLabel: 'Neogén Layer:',
          neogeneBody:
            'Az időtlen stabilitás rétege. Itt a tranzakciók megmásíthatatlanok, mint a jégbe fagyott kövületek.',
        },
        advantages: {
          title: '2. Stratégiai Előnyök a Jegybank számára',
          geoLabel: 'Geopolitikai Immunizáció:',
          geoBody:
            'Mivel a hálózat az Antarktisz-perspektívából (South Polar Projection) szerveződik, technikai értelemben leválik a Kelet-Nyugat közötti SWIFT/politikai konfliktusokról.',
          quantumLabel: 'Kvantum-rezisztens Alapok:',
          quantumBody:
            'A mérnöki precizitással tervezett kód jövőbiztos kriptográfiai algoritmusokra épít.',
          liquidityLabel: 'Likviditási Rugalmasság:',
          liquidityBody:
            'A CYF nem helyettesíti a fizikai forintot, hanem egy „digitális üzemanyagként” funkcionál a Backbone gerinchálózaton.',
        },
        phases: {
          title: '3. Implementációs Fázisok (Mérföldkövek)',
          step1Label: '“Ajánlat” az MNB számára:',
          step1Body:
            'A Magyar Nemzeti Bank az ajánlatunkat nem fogadta el... AZONBAN - ezután szabad a pálya, lépni, világszerte!',
          step2Label: 'Phase „Genesis” (The Root):',
          step2Body:
            'A Merlin-csomópont aktiválása az Iceberg Source-on. A hálózati konszenzus szabályainak lefektetése.',
          step3Label: 'Phase „Connectivity”:',
          step3Body:
            'Pénzügyi szereplők és jegybank(ok) meghívása Node-üzemeltetőként.',
          step4Label: 'Phase „Circulation”:',
          step4Body: 'A Cyberforint (CYF) első generációs kibocsátása az elosztott ledgeren.',
        },
        intent: {
          title: '4. Merlin Üzenete (A „Laza Központ”)',
          quote:
            '„A rendszer stabilitását nem a kényszer, hanem a kód matematikai integritása adja. Az MNB4MNB nem irányítani akarja a piacot, hanem biztosítani azt a gerincet, amelyen egy modern elosztott gazdaság a 21. században biztonsággal mozoghat.”',
        },
      },
    },
  },
  de: {
    title: 'Zsozso',
    heading: 'Das Iceberg Protocol',
    items: {
      intro: {
        title: 'Das Iceberg Protocol — Überblick',
        body: 'Blicke unter die Oberfläche. Baue eine stabile Zukunft auf einer tiefen und sicheren MLM-Infrastruktur auf der Stellar-Blockchain.',
        whitepaperLink: 'Das Whitepaper',
      },
      pingvins: {
        title: '🐧 Für Pinguine (Investoren, Händler)',
        beforeStrong: 'Wähle einen Eisberg und präge/verbrenne ',
        strong: 'CYBERFORINT (CYF)',
        afterStrong: '. Unabhängige Kursbewegung, algorithmisch geschützter Wert und null zentrale Manipulation.',
      },
      devs: {
        title: '🏗️ Für Entwickler',
        beforeStrong: 'Nutze unser Framework für deine eigenen MLM-Projekte. Sichere Nachrichtenübermittlung, N-stufige Tiefe und automatisierte Netzwerkverwaltung — betrieben mit ',
        strong: 'ZSOZSO',
        afterStrong: '.',
      },
      roots: {
        title: "⚙️ Für Root-Knoten ('Zentral'-Banken)",
        body: 'Wenn du Unabhängigkeit erreicht hast: Lege deine eigenen Regeln fest, präge/verbrenne CYF, stimme deine PID-Regler fein ab und führe dein eigenes Finanzökosystem.',
      },
      foundation: {
        title: 'Alles beginnt mit einem stabilen Fundament',
        beforeStrong: 'Der Treibstoff des Netzwerks ist ',
        strong: 'ZSOZSO',
        afterStrong: '. Hole es dir jetzt und werde Teil eines fortschrittlichen MLM-Frameworks auf Stellar.',
        explorerLink: 'ZSOZSO im Explorer ansehen →',
      },
      mnb: {
        badge: 'Neu',
        title: '❄️ MNB4MNB: Zusammenfassung (Executive Summary)',
        codeNameLabel: 'Projekt-Codename:',
        codeNameValue:
          'Merlin Neogene Backbone 4 Minden Nemzeti Banknak (ein ungarischer Satz mit der Bedeutung: „für alle Nationalbanken“ — natürlich für Nationen ohne Atomwaffen)',
        architectLabel: 'Chefarchitekt (Root):',
        architectValue: 'István Finta',
        assetLabel: 'Primäres Asset:',
        assetValue: 'Cyberforint (CYF)',
        philosophyLabel: 'Kernphilosophie:',
        philosophyValue:
          'Eine souveräne, verteilte Netzwerkinfrastruktur zur Verringerung internationaler Abhängigkeiten und systemischer Risiken.',
        arch: {
          title: '1. Architektur: Das „Eisberg“-Modell',
          intro:
            'Das System basiert auf Distributed-Ledger-Technologie (DLT) und nutzt die antarktische „Iceberg Source“ sowohl als symbolischen als auch als technischen Ursprung.',
          backboneLabel: 'Das Backbone:',
          backboneBody:
            'Ein P2P-Netzwerk (Peer-to-Peer) auf Basis einer „Zero-Trust“-Architektur. Jeder Teilnehmer validiert Transaktionen, aber keine einzelne Instanz besitzt absolute Kontrolle.',
          neogeneLabel: 'Die Neogen-Schicht:',
          neogeneBody:
            'Die Schicht zeitloser Stabilität. Transaktionen sind unveränderlich — konserviert wie Fossilien im Eis — und sichern ein dauerhaftes, nicht manipulierbares Register.',
        },
        advantages: {
          title: '2. Strategische Vorteile für die Zentralbank',
          geoLabel: 'Geopolitische Immunisierung:',
          geoBody:
            'Durch die Ausrichtung des Netzwerks aus südpolarer Perspektive (azimutale Projektion) entkoppelt sich das System technisch von Ost-West-Konflikten und zentralisierten Zahlungssystemen (z. B. SWIFT).',
          quantumLabel: 'Quantenresistente Grundlagen:',
          quantumBody:
            'Mit der Präzision moderner Industriesoftware entwickelt, nutzt die Codebasis zukunftssichere kryptografische Algorithmen.',
          liquidityLabel: 'Liquiditätsflexibilität:',
          liquidityBody:
            'Der CYF (Cyberforint) ersetzt den Fiat-Forint nicht, sondern fungiert als „digitaler Treibstoff“ für die souveräne Backbone-Infrastruktur.',
        },
        phases: {
          title: '3. Umsetzungsphasen (Meilensteine)',
          step1Label: 'Ein „Angebot“ an die MNB:',
          step1Body:
            'Die Ungarische Nationalbank hat UNSER erstes Angebot nicht angenommen... Aber — ab jetzt können wir WELTWEIT (!) Angebote unterbreiten.',
          step2Label: 'Phase „Genesis“ (The Root):',
          step2Body:
            'Aktivierung des Merlin-Knotens an der Iceberg Source. Festlegung der Netzwerk-Konsensregeln.',
          step3Label: 'Phase „Connectivity“:',
          step3Body:
            'Anbindung inländischer Finanzinstitute und Zentralbanken als dedizierte Node-Betreiber.',
          step4Label: 'Phase „Circulation“:',
          step4Body: 'Ausgabe der ersten Generation des Cyberforint (CYF) auf dem verteilten Ledger.',
        },
        intent: {
          title: '4. Absichtserklärung (Die dezentrale Wurzel)',
          quote:
            '„Systemische Stabilität entsteht nicht durch Zwang, sondern durch die mathematische Integrität des Codes. MNB4MNB will den Markt nicht dominieren; es will das widerstandsfähige Rückgrat bereitstellen, auf dem eine moderne verteilte Wirtschaft im 21. Jahrhundert sicher agieren kann.“',
        },
      },
    },
  },
  es: {
    title: 'Zsozso',
    heading: 'El Iceberg Protocol',
    items: {
      intro: {
        title: 'El Iceberg Protocol — Resumen',
        body: 'Mira más allá de la superficie. Construye un futuro estable sobre una infraestructura MLM profunda y segura en la blockchain Stellar.',
        whitepaperLink: 'El whitepaper',
      },
      pingvins: {
        title: '🐧 Para Pingüinos (inversores, operadores)',
        beforeStrong: 'Elige un iceberg y emite/quema ',
        strong: 'CYBERFORINT (CYF)',
        afterStrong: '. Movimiento de precio independiente, valor protegido algorítmicamente y cero manipulación central.',
      },
      devs: {
        title: '🏗️ Para desarrolladores',
        beforeStrong: 'Utiliza nuestro framework para tus propios proyectos MLM. Mensajería segura, profundidad de N niveles y gestión automatizada de redes — impulsado por ',
        strong: 'ZSOZSO',
        afterStrong: '.',
      },
      roots: {
        title: "⚙️ Para nodos raíz (bancos 'centrales')",
        body: 'Si tienes independencia: establece tus propias reglas, emite/quema CYF, ajusta tus controladores PID y lidera tu propio ecosistema financiero.',
      },
      foundation: {
        title: 'Todo comienza con una base estable',
        beforeStrong: 'El combustible de la red es ',
        strong: 'ZSOZSO',
        afterStrong: '. Consíguelo ahora y forma parte de un framework MLM avanzado en Stellar.',
        explorerLink: 'Ver ZSOZSO en el Explorer →',
      },
      mnb: {
        badge: 'Nuevo',
        title: '❄️ MNB4MNB: Resumen ejecutivo',
        codeNameLabel: 'Nombre en clave del proyecto:',
        codeNameValue:
          'Merlin Neogene Backbone 4 Minden Nemzeti Banknak (una frase húngara que significa: «para todos los bancos nacionales» — por supuesto, para naciones sin armas nucleares)',
        architectLabel: 'Arquitecto principal (Root):',
        architectValue: 'István Finta',
        assetLabel: 'Activo principal:',
        assetValue: 'Cyberforint (CYF)',
        philosophyLabel: 'Filosofía central:',
        philosophyValue:
          'Una infraestructura de red soberana y distribuida diseñada para mitigar la dependencia internacional y el riesgo sistémico.',
        arch: {
          title: '1. Arquitectura: El modelo «Iceberg»',
          intro:
            'El sistema se construye sobre tecnología de libro mayor distribuido (DLT), utilizando la «Iceberg Source» antártica como origen tanto simbólico como técnico.',
          backboneLabel: 'El Backbone:',
          backboneBody:
            'Una red P2P (Peer-to-Peer) basada en una arquitectura «Zero Trust». Cada participante valida transacciones, pero ninguna entidad posee el control absoluto.',
          neogeneLabel: 'La capa Neógena:',
          neogeneBody:
            'La capa de estabilidad atemporal. Las transacciones son inmutables — preservadas como fósiles en el hielo — garantizando un registro permanente e inalterable.',
        },
        advantages: {
          title: '2. Ventajas estratégicas para el banco central',
          geoLabel: 'Inmunización geopolítica:',
          geoBody:
            'Al organizar la red desde una perspectiva polar sur (proyección azimutal), el sistema se desacopla técnicamente de los conflictos geopolíticos Este-Oeste y de los rieles de pago centralizados (p. ej., SWIFT).',
          quantumLabel: 'Fundamentos resistentes a la computación cuántica:',
          quantumBody:
            'Diseñado con la precisión del software industrial de alto nivel, el código utiliza algoritmos criptográficos preparados para el futuro.',
          liquidityLabel: 'Flexibilidad de liquidez:',
          liquidityBody:
            'El CYF (Cyberforint) no actúa como reemplazo del florín fiduciario, sino como un «combustible digital» para la infraestructura soberana del Backbone.',
        },
        phases: {
          title: '3. Fases de implementación (Hitos)',
          step1Label: 'Una «oferta» a la MNB:',
          step1Body:
            'El Banco Nacional de Hungría no aceptó NUESTRA primera oferta... Pero a partir de ahora podemos presentar ofertas EN TODO EL MUNDO (!).',
          step2Label: 'Fase «Genesis» (The Root):',
          step2Body:
            'Activación del nodo Merlin en la Iceberg Source. Establecimiento de las reglas de consenso de la red.',
          step3Label: 'Fase «Connectivity»:',
          step3Body:
            'Incorporación de instituciones financieras nacionales y bancos centrales como operadores de nodos dedicados.',
          step4Label: 'Fase «Circulation»:',
          step4Body: 'Emisión de la primera generación de Cyberforint (CYF) en el libro mayor distribuido.',
        },
        intent: {
          title: '4. Declaración de intenciones (La raíz descentralizada)',
          quote:
            '«La estabilidad sistémica no se deriva de la coerción, sino de la integridad matemática del código. MNB4MNB no busca dominar el mercado; busca proporcionar la columna vertebral resiliente sobre la que una economía distribuida moderna pueda operar con seguridad en el siglo XXI.»',
        },
      },
    },
  },
  fr: {
    title: 'Zsozso',
    heading: 'L’Iceberg Protocol',
    items: {
      intro: {
        title: 'L’Iceberg Protocol — Aperçu',
        body: 'Regardez au-delà de la surface. Construisez un avenir stable sur une infrastructure MLM profonde et sécurisée sur la blockchain Stellar.',
        whitepaperLink: 'Le whitepaper',
      },
      pingvins: {
        title: '🐧 Pour les Pingouins (investisseurs, traders)',
        beforeStrong: 'Choisissez un iceberg et émettez/brûlez du ',
        strong: 'CYBERFORINT (CYF)',
        afterStrong: '. Évolution de prix indépendante, valeur protégée algorithmiquement et zéro manipulation centrale.',
      },
      devs: {
        title: '🏗️ Pour les développeurs',
        beforeStrong: 'Utilisez notre framework pour vos propres projets MLM. Messagerie sécurisée, profondeur à N niveaux et gestion automatisée du réseau — propulsé par ',
        strong: 'ZSOZSO',
        afterStrong: '.',
      },
      roots: {
        title: "⚙️ Pour les nœuds racines (banques « centrales »)",
        body: 'Si vous avez acquis votre indépendance : établissez vos propres règles, émettez/brûlez du CYF, ajustez vos régulateurs PID et dirigez votre propre écosystème financier.',
      },
      foundation: {
        title: 'Tout commence par une base stable',
        beforeStrong: 'Le carburant du réseau est le ',
        strong: 'ZSOZSO',
        afterStrong: '. Obtenez-le dès maintenant et rejoignez un framework MLM avancé sur Stellar.',
        explorerLink: 'Voir ZSOZSO sur l’Explorer →',
      },
      mnb: {
        badge: 'Nouveau',
        title: '❄️ MNB4MNB : Synthèse exécutive (Executive Summary)',
        codeNameLabel: 'Nom de code du projet :',
        codeNameValue:
          'Merlin Neogene Backbone 4 Minden Nemzeti Banknak (une phrase hongroise signifiant : « pour toutes les banques nationales » — bien sûr pour les nations sans armes nucléaires)',
        architectLabel: 'Architecte principal (Root) :',
        architectValue: 'István Finta',
        assetLabel: 'Actif principal :',
        assetValue: 'Cyberforint (CYF)',
        philosophyLabel: 'Philosophie fondamentale :',
        philosophyValue:
          'Une infrastructure réseau souveraine et distribuée conçue pour atténuer la dépendance internationale et le risque systémique.',
        arch: {
          title: '1. Architecture : Le modèle « Iceberg »',
          intro:
            'Le système repose sur la technologie des registres distribués (DLT), en utilisant l’« Iceberg Source » antarctique comme origine à la fois symbolique et technique.',
          backboneLabel: 'Le Backbone :',
          backboneBody:
            'Un réseau P2P (Peer-to-Peer) basé sur une architecture « Zero Trust ». Chaque participant valide les transactions, mais aucune entité unique ne détient le contrôle absolu.',
          neogeneLabel: 'La couche Néogène :',
          neogeneBody:
            'La couche de stabilité intemporelle. Les transactions sont immuables — préservées comme des fossiles dans la glace — garantissant un registre permanent et inaltérable.',
        },
        advantages: {
          title: '2. Avantages stratégiques pour la banque centrale',
          geoLabel: 'Immunisation géopolitique :',
          geoBody:
            'En organisant le réseau depuis une perspective polaire sud (projection azimutale), le système se découple techniquement des conflits géopolitiques Est-Ouest et des rails de paiement centralisés (par ex. SWIFT).',
          quantumLabel: 'Fondations résistantes au quantique :',
          quantumBody:
            'Conçu avec la précision d’un logiciel industriel haut de gamme, le code utilise des algorithmes cryptographiques pérennes.',
          liquidityLabel: 'Flexibilité de liquidité :',
          liquidityBody:
            'Le CYF (Cyberforint) ne remplace pas le forint fiduciaire, mais agit comme un « carburant numérique » pour l’infrastructure souveraine du Backbone.',
        },
        phases: {
          title: '3. Phases de mise en œuvre (Jalons)',
          step1Label: 'Une « offre » à la MNB :',
          step1Body:
            'La Banque nationale de Hongrie n’a pas accepté NOTRE première offre... Mais nous pouvons désormais soumettre des offres DANS LE MONDE ENTIER (!).',
          step2Label: 'Phase « Genesis » (The Root) :',
          step2Body:
            'Activation du nœud Merlin à l’Iceberg Source. Établissement des règles de consensus du réseau.',
          step3Label: 'Phase « Connectivity » :',
          step3Body:
            'Intégration d’institutions financières nationales et de banques centrales comme opérateurs de nœuds dédiés.',
          step4Label: 'Phase « Circulation » :',
          step4Body: 'Émission de la première génération de Cyberforint (CYF) sur le registre distribué.',
        },
        intent: {
          title: '4. Déclaration d’intention (La racine décentralisée)',
          quote:
            '« La stabilité systémique ne découle pas de la coercition, mais de l’intégrité mathématique du code. MNB4MNB ne cherche pas à dominer le marché ; il vise à fournir la colonne vertébrale résiliente sur laquelle une économie distribuée moderne peut opérer en toute sécurité au XXIe siècle. »',
        },
      },
    },
  },
};
