import type { Locale } from '../routes';

export const CONTACT_URLS = {
  bitcointalk: 'https://bitcointalk.org/index.php?topic=5492539.0',
  bsky: 'https://bsky.app/profile/zsozsoonstellar.bsky.social',
  discord: 'https://discord.gg/stellardev',
  webpageRepo: 'https://github.com/ifinta/zsozso-webpage',
  adminPwa: 'https://ifinta.github.io/admin/',
  gunConnectPwa: 'https://ifinta.github.io/gun-connect/',
  gunConnectRepo: 'https://github.com/ifinta/gun-connect',
  proofOfZsozsoPwa: 'https://ifinta.github.io/proof-of-zsozso/',
  gitConnectPwa: 'https://ifinta.github.io/git-connect/',
  merlinPwa: 'https://ifinta.github.io/merlin/',
  cyfPwa: 'https://ifinta.github.io/cyf/',
  mlmPwa: 'https://ifinta.github.io/mlm/',
  sPwa: 'https://ifinta.github.io/sPWA/',
  stellarToml: 'https://zsozso.info/.well-known/stellar.toml',
  profile: 'https://ifinta.github.io/profil',
} as const;

export interface ContactContent {
  title: string;
  heading: string;
  bitcointalk: { title: string; linkText: string };
  bsky: { title: string; linkText: string };
  discord: { title: string; linkText: string; afterLink: string };
  github: {
    title: string;
    repoLinkText: string;
    pwaIntro: string;
    primaryFocusBadge: string;
    repoWord: string;
    adminDesc: string;
    gunConnectDesc: string;
    proofDesc: string;
    gitConnectDesc: string;
    merlinDesc: string;
    cyfDesc: string;
    mlmDesc: string;
    sPwaDesc: string;
  };
  about: {
    title: string;
    tomlBefore: string;
    tomlAfter: string;
    aboutMeLink: string;
    aboutMeAfter: string;
  };
}

export const CONTACT_CONTENT: Record<Locale, ContactContent> = {
  en: {
    title: 'Zsozso-Contact',
    heading: 'Contact',
    bitcointalk: { title: 'Bitcointalk', linkText: 'bitcointalk.org announcement' },
    bsky: { title: 'bsky.app', linkText: 'bsky.app profile' },
    discord: {
      title: 'Discord',
      linkText: 'Join Stellar Dev Discord',
      afterLink:
        ' — to reach me and the Stellar Dev Community if you have serious technical hints, questions, ...',
    },
    github: {
      title: 'GitHub',
      repoLinkText: "The repo' of this webpage",
      pwaIntro:
        'All PWA apps below are currently under active testing (using local/test networks where noted). Be patient, please.',
      primaryFocusBadge: 'primary focus',
      repoWord: 'repo',
      adminDesc: ' — Admin & offline log sync PWA (in testing)',
      gunConnectDesc: ' — Decentralized GunDB peer & graph PWA (in testing)',
      proofDesc: ' — Stellar/Soroban time-locked ZSOZSO vault PWA (in testing)',
      gitConnectDesc: ' — Repository sync & Git helper PWA (in testing)',
      merlinDesc: ' — Ecosystem operations & diagnostics PWA (in testing)',
      cyfDesc: ' — Cyberforint (CYF) mint/burn PWA (in testing)',
      mlmDesc: ' — Multi-level networking (Iceberg Protocol) PWA (in testing)',
      sPwaDesc: ' — Minimal offline-first PWA template (in testing)',
    },
    about: {
      title: 'About us',
      tomlBefore: 'The content of our official ',
      tomlAfter: '',
      aboutMeLink: 'About me',
      aboutMeAfter: ' This is my CV, profil',
    },
  },
  hu: {
    title: 'Zsozso-Kapcsolat',
    heading: 'Kapcsolat',
    bitcointalk: { title: 'Bitcointalk', linkText: 'bitcointalk.org bejelentés' },
    bsky: { title: 'bsky.app', linkText: 'bsky.app profil' },
    discord: {
      title: 'Discord',
      linkText: 'Csatlakozz a Stellar Dev Discordhoz',
      afterLink:
        ' — itt elérsz engem és a Stellar fejlesztői közösséget, ha komoly technikai észrevételed, kérdésed van, ...',
    },
    github: {
      title: 'GitHub',
      repoLinkText: 'Ennek a weboldalnak a repója',
      pwaIntro:
        'Az alábbi PWA alkalmazások jelenleg aktív tesztelés alatt állnak (helyi/teszthálózatokon, ahol jelezve van). Kérjük, legyetek türelemmel.',
      primaryFocusBadge: 'elsődleges fókusz',
      repoWord: 'repo',
      adminDesc: ' — Admin és offline naplószinkron PWA (tesztelés alatt)',
      gunConnectDesc: ' — Decentralizált GunDB peer és gráf PWA (tesztelés alatt)',
      proofDesc: ' — Stellar/Soroban időzáras ZSOZSO trezor PWA (tesztelés alatt)',
      gitConnectDesc: ' — Repószinkron és Git segéd PWA (tesztelés alatt)',
      merlinDesc: ' — Ökoszisztéma-üzemeltetési és diagnosztikai PWA (tesztelés alatt)',
      cyfDesc: ' — Cyberforint (CYF) kibocsátó/égető PWA (tesztelés alatt)',
      mlmDesc: ' — Többszintű hálózatépítési (Jéghegy Protokoll) PWA (tesztelés alatt)',
      sPwaDesc: ' — Minimális offline-first PWA sablon (tesztelés alatt)',
    },
    about: {
      title: 'Rólunk',
      tomlBefore: 'Hivatalos ',
      tomlAfter: ' fájlunk tartalma',
      aboutMeLink: 'Rólam',
      aboutMeAfter: ' — Ez az önéletrajzom, profilom',
    },
  },
  de: {
    title: 'Zsozso-Kontakt',
    heading: 'Kontakt',
    bitcointalk: { title: 'Bitcointalk', linkText: 'bitcointalk.org-Ankündigung' },
    bsky: { title: 'bsky.app', linkText: 'bsky.app-Profil' },
    discord: {
      title: 'Discord',
      linkText: 'Dem Stellar Dev Discord beitreten',
      afterLink:
        ' — um mich und die Stellar-Entwickler-Community zu erreichen, wenn du ernsthafte technische Hinweise, Fragen usw. hast...',
    },
    github: {
      title: 'GitHub',
      repoLinkText: 'Das Repository dieser Webseite',
      pwaIntro:
        'Alle unten aufgeführten PWA-Apps befinden sich derzeit im aktiven Testbetrieb (soweit vermerkt in lokalen/Testnetzwerken). Bitte habt etwas Geduld.',
      primaryFocusBadge: 'Hauptfokus',
      repoWord: 'Repo',
      adminDesc: ' — Admin- & Offline-Log-Sync-PWA (im Test)',
      gunConnectDesc: ' — Dezentrale GunDB-Peer- & Graph-PWA (im Test)',
      proofDesc: ' — Zeitgesperrte Stellar/Soroban-ZSOZSO-Tresor-PWA (im Test)',
      gitConnectDesc: ' — Repository-Sync- & Git-Hilfs-PWA (im Test)',
      merlinDesc: ' — Ökosystem-Betriebs- & Diagnose-PWA (im Test)',
      cyfDesc: ' — Cyberforint-(CYF)-Mint/Burn-PWA (im Test)',
      mlmDesc: ' — Multi-Level-Networking-PWA (Iceberg Protocol, im Test)',
      sPwaDesc: ' — Minimale Offline-First-PWA-Vorlage (im Test)',
    },
    about: {
      title: 'Über uns',
      tomlBefore: 'Der Inhalt unserer offiziellen ',
      tomlAfter: '-Datei',
      aboutMeLink: 'Über mich',
      aboutMeAfter: ' — Dies ist mein Lebenslauf, Profil',
    },
  },
  es: {
    title: 'Zsozso-Contacto',
    heading: 'Contacto',
    bitcointalk: { title: 'Bitcointalk', linkText: 'Anuncio en bitcointalk.org' },
    bsky: { title: 'bsky.app', linkText: 'Perfil en bsky.app' },
    discord: {
      title: 'Discord',
      linkText: 'Únete al Discord de Stellar Dev',
      afterLink:
        ' — para contactarme a mí y a la comunidad de desarrolladores de Stellar si tienes sugerencias o preguntas técnicas serias...',
    },
    github: {
      title: 'GitHub',
      repoLinkText: 'El repositorio de esta página web',
      pwaIntro:
        'Todas las aplicaciones PWA de abajo están actualmente en fase activa de pruebas (usando redes locales/de prueba cuando se indica). Por favor, ten paciencia.',
      primaryFocusBadge: 'foco principal',
      repoWord: 'repo',
      adminDesc: ' — PWA de administración y sincronización de registros offline (en pruebas)',
      gunConnectDesc: ' — PWA descentralizada de nodos y grafos GunDB (en pruebas)',
      proofDesc: ' — PWA de bóveda ZSOZSO con bloqueo temporal en Stellar/Soroban (en pruebas)',
      gitConnectDesc: ' — PWA de sincronización de repositorios y ayuda Git (en pruebas)',
      merlinDesc: ' — PWA de operaciones y diagnóstico del ecosistema (en pruebas)',
      cyfDesc: ' — PWA de emisión/quema de Cyberforint (CYF) (en pruebas)',
      mlmDesc: ' — PWA de redes multinivel (Iceberg Protocol) (en pruebas)',
      sPwaDesc: ' — Plantilla PWA mínima offline-first (en pruebas)',
    },
    about: {
      title: 'Sobre nosotros',
      tomlBefore: 'El contenido de nuestro ',
      tomlAfter: ' oficial',
      aboutMeLink: 'Sobre mí',
      aboutMeAfter: ' — Este es mi CV, perfil',
    },
  },
  fr: {
    title: 'Zsozso-Contact',
    heading: 'Contact',
    bitcointalk: { title: 'Bitcointalk', linkText: 'Annonce sur bitcointalk.org' },
    bsky: { title: 'bsky.app', linkText: 'Profil bsky.app' },
    discord: {
      title: 'Discord',
      linkText: 'Rejoindre le Discord Stellar Dev',
      afterLink:
        ' — pour me joindre ainsi que la communauté des développeurs Stellar si vous avez des remarques ou questions techniques sérieuses...',
    },
    github: {
      title: 'GitHub',
      repoLinkText: 'Le dépôt de cette page web',
      pwaIntro:
        'Toutes les applications PWA ci-dessous sont actuellement en phase active de test (sur des réseaux locaux/de test lorsque indiqué). Merci de faire preuve de patience.',
      primaryFocusBadge: 'priorité principale',
      repoWord: 'dépôt',
      adminDesc: ' — PWA d’administration et de synchronisation de journaux hors ligne (en test)',
      gunConnectDesc: ' — PWA décentralisée de pairs et graphes GunDB (en test)',
      proofDesc: ' — PWA de coffre ZSOZSO verrouillé dans le temps sur Stellar/Soroban (en test)',
      gitConnectDesc: ' — PWA de synchronisation de dépôts et d’aide Git (en test)',
      merlinDesc: ' — PWA d’exploitation et de diagnostic de l’écosystème (en test)',
      cyfDesc: ' — PWA d’émission/destruction de Cyberforint (CYF) (en test)',
      mlmDesc: ' — PWA de réseau multiniveau (Iceberg Protocol) (en test)',
      sPwaDesc: ' — Modèle PWA minimal offline-first (en test)',
    },
    about: {
      title: 'À propos de nous',
      tomlBefore: 'Le contenu de notre fichier officiel ',
      tomlAfter: '',
      aboutMeLink: 'À propos de moi',
      aboutMeAfter: ' — Voici mon CV, mon profil',
    },
  },
};
