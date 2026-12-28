import type { Locale } from '../routes';

export interface OpenTasksContent {
  title: string;
  heading: string;
  task1BeforeLink: string;
  contactLinkText: string;
  task1AfterLink: string;
  task2: string;
  task3: string;
}

export const OPENTASKS_CONTENT: Record<Locale, OpenTasksContent> = {
  en: {
    title: 'Zsozso-Open tasks',
    heading: 'Open tasks:',
    task1BeforeLink: "To test on the testnet the PWA App's we building... Please, check ",
    contactLinkText: 'Contact',
    task1AfterLink: " page. Some App's and sources are already visible for the public.",
    task2: 'To start Stellar Network Mainnet servers in Hungary.',
    task3:
      'To start a new Stellar Testnetwork in Hungary - to support the GunDB community and to test this and other Stellar Network project.',
  },
  hu: {
    title: 'Zsozso-Nyitott feladatok',
    heading: 'Nyitott feladatok:',
    task1BeforeLink:
      'Az általunk fejlesztett PWA alkalmazások tesztelése a teszthálózaton... Kérjük, nézd meg a ',
    contactLinkText: 'Kapcsolat',
    task1AfterLink:
      ' oldalt. Néhány alkalmazás és forráskód már nyilvánosan is elérhető.',
    task2: 'Stellar Network Mainnet szerverek elindítása Magyarországon.',
    task3:
      'Egy új Stellar teszthálózat elindítása Magyarországon — a GunDB közösség támogatására, valamint ennek és más Stellar Network projekteknek a tesztelésére.',
  },
  de: {
    title: 'Zsozso-Offene Aufgaben',
    heading: 'Offene Aufgaben:',
    task1BeforeLink:
      'Die von uns entwickelten PWA-Apps im Testnetz testen... Bitte besuche die Seite ',
    contactLinkText: 'Kontakt',
    task1AfterLink:
      '. Einige Apps und Quellcodes sind bereits öffentlich einsehbar.',
    task2: 'Stellar-Network-Mainnet-Server in Ungarn starten.',
    task3:
      'Ein neues Stellar-Testnetzwerk in Ungarn starten — um die GunDB-Community zu unterstützen und dieses sowie weitere Stellar-Network-Projekte zu testen.',
  },
  es: {
    title: 'Zsozso-Tareas abiertas',
    heading: 'Tareas abiertas:',
    task1BeforeLink:
      'Probar en la testnet las aplicaciones PWA que estamos construyendo... Por favor, visita la página de ',
    contactLinkText: 'Contacto',
    task1AfterLink:
      '. Algunas aplicaciones y códigos fuente ya son visibles para el público.',
    task2: 'Iniciar servidores de la red principal (Mainnet) de Stellar Network en Hungría.',
    task3:
      'Iniciar una nueva red de pruebas (Testnetwork) de Stellar en Hungría — para apoyar a la comunidad GunDB y probar este y otros proyectos de Stellar Network.',
  },
  fr: {
    title: 'Zsozso-Tâches ouvertes',
    heading: 'Tâches ouvertes :',
    task1BeforeLink:
      'Tester sur le testnet les applications PWA que nous développons... Veuillez consulter la page ',
    contactLinkText: 'Contact',
    task1AfterLink:
      '. Certaines applications et sources sont déjà visibles publiquement.',
    task2: 'Démarrer des serveurs Mainnet de Stellar Network en Hongrie.',
    task3:
      'Démarrer un nouveau réseau de test Stellar en Hongrie — pour soutenir la communauté GunDB et tester ce projet ainsi que d’autres projets Stellar Network.',
  },
};
