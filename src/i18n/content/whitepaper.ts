import type { Locale } from '../routes';

export const GITHUB_PROFILE_URL = 'https://github.com/ifinta';

export interface WhitepaperContent {
  title: string;
  heading: string;
  noticeTitle: string;
  paragraph1: string;
  paragraph2: string;
  openSourceTitle: string;
  openSourceBody: string;
  finalBeforeLink: string;
  githubLinkText: string;
  finalAfterLink: string;
  copyright: string;
}

export const WHITEPAPER_CONTENT: Record<Locale, WhitepaperContent> = {
  en: {
    title: 'Zsozso-Whitepaper',
    heading: 'Technical Framework & Regulatory Notice',
    noticeTitle: 'Notice to the Global Community and Institutional Partners:',
    paragraph1:
      'The ZSOZSO core ecosystem operates strictly as a fixed, decentralized ledger utility (100,000,000,000 tokens) designed to interface with international banking architectures, academic research networks, and planetary climate-cooling initiatives.',
    paragraph2:
      'To ensure absolute adherence to evolving global regulations, including the European Union’s Markets in Crypto-Assets (MiCA) framework, the public consumer-facing documentation is undergoing a long-term administrative review. Aligning state-level banking bureaucracy with cross-border legal systems is an extended institutional process.',
    openSourceTitle: 'Open-Source Architecture:',
    openSourceBody:
      'The technical engineering, architectural blueprints, and core targets of this decentralized network are fully open-source. Verified developers, sovereign bank systems, and academic researchers can independently audit the active source code directly through our official repository channels.',
    finalBeforeLink:
      'For early versions of the whitepapers and live code-level developments, please reference our repository trees or track foundational updates via ',
    githubLinkText: 'ifinta on GitHub',
    finalAfterLink:
      ' or through our official social channels. Once the whitepaper has completed the MiCA review process, it will be republished here and the entire web platform will be updated accordingly. Until that time, only this notice stands as the legally binding statement from the issuer. Any other legacy text remaining on this platform is preserved strictly for historical reasons to document our initial commitments to our community. The implementation of MiCA is a sound regulatory decision that has prompted deep analysis within our team, and we look forward to publishing our formal responses in due course.',
    copyright: '© 2024 Iceberg Protocol Development Team. Built on Stellar.',
  },
  hu: {
    title: 'Zsozso-Whitepaper',
    heading: 'Technikai keretrendszer és szabályozási tájékoztató',
    noticeTitle: 'Tájékoztató a globális közösség és az intézményi partnerek számára:',
    paragraph1:
      'A ZSOZSO alap-ökoszisztéma kizárólag rögzített mennyiségű, decentralizált főkönyvi segédeszközként (100 000 000 000 token) működik, amelyet nemzetközi banki architektúrákkal, tudományos kutatói hálózatokkal és globális klímahűtési kezdeményezésekkel való együttműködésre terveztek.',
    paragraph2:
      'A változó globális szabályozásoknak — köztük az Európai Unió kriptoeszköz-piacokról szóló (MiCA) rendeletének — való teljes megfelelés érdekében a nyilvános, fogyasztóknak szóló dokumentáció hosszú távú adminisztratív felülvizsgálat alatt áll. Az állami szintű banki bürokrácia és a határokon átnyúló jogrendszerek összehangolása hosszadalmas intézményi folyamat.',
    openSourceTitle: 'Nyílt forráskódú architektúra:',
    openSourceBody:
      'Ennek a decentralizált hálózatnak a műszaki megvalósítása, architektúra-tervei és alapvető célkitűzései teljes mértékben nyílt forráskódúak. Az ellenőrzött fejlesztők, szuverén bankrendszerek és tudományos kutatók hivatalos tárolócsatornáinkon keresztül közvetlenül és függetlenül auditálhatják az aktív forráskódot.',
    finalBeforeLink:
      'A whitepaper korábbi verzióihoz és az élő, kódszintű fejlesztésekhez kérjük, tekintse meg tárolóinkat, vagy kövesse az alapvető frissítéseket itt: ',
    githubLinkText: 'ifinta a GitHubon',
    finalAfterLink:
      ', illetve hivatalos közösségi csatornáinkon. Amint a whitepaper lezárja a MiCA felülvizsgálati folyamatot, újra közzétesszük itt, és a teljes webplatformot ennek megfelelően frissítjük. Addig kizárólag ez a tájékoztató minősül a kibocsátó jogilag kötelező érvényű nyilatkozatának. A platformon fennmaradó bármely egyéb korábbi szöveg kizárólag történeti okokból maradt meg, hogy dokumentálja a közösségünk iránti kezdeti vállalásainkat. A MiCA bevezetése megalapozott szabályozási döntés, amely csapatunkon belül mélyreható elemzést indított el, és várakozással tekintünk hivatalos válaszaink kellő időben történő közzététele elé.',
    copyright: '© 2024 Iceberg Protocol Development Team. Built on Stellar.',
  },
  de: {
    title: 'Zsozso-Whitepaper',
    heading: 'Technischer Rahmen und regulatorischer Hinweis',
    noticeTitle: 'Mitteilung an die globale Gemeinschaft und institutionelle Partner:',
    paragraph1:
      'Das ZSOZSO-Kernökosystem arbeitet strikt als festes, dezentrales Ledger-Utility-System (100.000.000.000 Token), das für die Schnittstelle zu internationalen Bankenarchitekturen, akademischen Forschungsnetzwerken und globalen Klimakühlungsinitiativen konzipiert ist.',
    paragraph2:
      'Um die vollständige Einhaltung sich entwickelnder globaler Vorschriften, einschließlich der EU-Verordnung über Märkte für Kryptowerte (MiCA), sicherzustellen, durchläuft die öffentlich zugängliche Verbraucherdokumentation eine langfristige administrative Prüfung. Die Abstimmung staatlicher Bankbürokratie mit grenzüberschreitenden Rechtssystemen ist ein langwieriger institutioneller Prozess.',
    openSourceTitle: 'Open-Source-Architektur:',
    openSourceBody:
      'Die technische Entwicklung, die Architekturentwürfe und die Kernziele dieses dezentralen Netzwerks sind vollständig Open Source. Verifizierte Entwickler, souveräne Bankensysteme und akademische Forschende können den aktiven Quellcode direkt über unsere offiziellen Repository-Kanäle unabhängig prüfen.',
    finalBeforeLink:
      'Frühere Versionen der Whitepapers sowie aktuelle Entwicklungen auf Code-Ebene finden Sie in unseren Repository-Strukturen oder über grundlegende Updates bei ',
    githubLinkText: 'ifinta auf GitHub',
    finalAfterLink:
      ' sowie über unsere offiziellen sozialen Kanäle. Sobald das Whitepaper das MiCA-Prüfungsverfahren abgeschlossen hat, wird es hier erneut veröffentlicht und die gesamte Webplattform entsprechend aktualisiert. Bis dahin gilt ausschließlich dieser Hinweis als rechtsverbindliche Erklärung des Emittenten. Alle anderen auf dieser Plattform verbleibenden älteren Texte werden ausschließlich aus historischen Gründen aufbewahrt, um unsere ursprünglichen Zusagen gegenüber der Gemeinschaft zu dokumentieren. Die Einführung von MiCA ist eine fundierte regulatorische Entscheidung, die in unserem Team zu einer tiefgehenden Analyse geführt hat, und wir freuen uns darauf, unsere formellen Antworten zu gegebener Zeit zu veröffentlichen.',
    copyright: '© 2024 Iceberg Protocol Development Team. Built on Stellar.',
  },
  es: {
    title: 'Zsozso-Whitepaper',
    heading: 'Marco técnico y aviso regulatorio',
    noticeTitle: 'Aviso a la comunidad global y a los socios institucionales:',
    paragraph1:
      'El ecosistema principal de ZSOZSO opera estrictamente como una utilidad fija de libro mayor descentralizado (100.000.000.000 de tokens) diseñada para conectarse con arquitecturas bancarias internacionales, redes de investigación académica e iniciativas planetarias de enfriamiento climático.',
    paragraph2:
      'Para garantizar el cumplimiento absoluto de las normativas globales en evolución, incluido el marco europeo de Mercados de Criptoactivos (MiCA), la documentación pública orientada a los consumidores se encuentra en un proceso de revisión administrativa a largo plazo. Alinear la burocracia bancaria estatal con los sistemas legales transfronterizos es un proceso institucional prolongado.',
    openSourceTitle: 'Arquitectura de código abierto:',
    openSourceBody:
      'La ingeniería técnica, los planos arquitectónicos y los objetivos principales de esta red descentralizada son completamente de código abierto. Los desarrolladores verificados, los sistemas bancarios soberanos y los investigadores académicos pueden auditar de forma independiente el código fuente activo directamente a través de nuestros canales oficiales de repositorio.',
    finalBeforeLink:
      'Para consultar versiones anteriores de los whitepapers y los desarrollos en vivo a nivel de código, consulta nuestros repositorios o sigue las actualizaciones fundamentales mediante ',
    githubLinkText: 'ifinta en GitHub',
    finalAfterLink:
      ' o a través de nuestros canales sociales oficiales. Una vez que el whitepaper haya completado el proceso de revisión de MiCA, volverá a publicarse aquí y toda la plataforma web se actualizará en consecuencia. Hasta entonces, únicamente este aviso constituye la declaración legalmente vinculante del emisor. Cualquier otro texto anterior que permanezca en esta plataforma se conserva estrictamente por motivos históricos para documentar nuestros compromisos iniciales con la comunidad. La implementación de MiCA es una decisión regulatoria acertada que ha impulsado un análisis profundo dentro de nuestro equipo, y esperamos publicar nuestras respuestas formales a su debido tiempo.',
    copyright: '© 2024 Iceberg Protocol Development Team. Built on Stellar.',
  },
  fr: {
    title: 'Zsozso-Whitepaper',
    heading: 'Cadre technique et avis réglementaire',
    noticeTitle: 'Avis à la communauté mondiale et aux partenaires institutionnels :',
    paragraph1:
      'L’écosystème principal ZSOZSO fonctionne strictement comme un utilitaire fixe sur registre décentralisé (100 000 000 000 de jetons) conçu pour s’interfacer avec les architectures bancaires internationales, les réseaux de recherche académique et les initiatives planétaires de refroidissement climatique.',
    paragraph2:
      'Afin d’assurer une conformité absolue avec les réglementations mondiales en évolution, notamment le règlement européen sur les marchés de crypto-actifs (MiCA), la documentation publique destinée aux consommateurs fait l’objet d’une révision administrative à long terme. L’harmonisation de la bureaucratie bancaire nationale avec les systèmes juridiques transfrontaliers est un processus institutionnel de longue haleine.',
    openSourceTitle: 'Architecture open source :',
    openSourceBody:
      'L’ingénierie technique, les plans d’architecture et les objectifs fondamentaux de ce réseau décentralisé sont entièrement open source. Les développeurs vérifiés, les systèmes bancaires souverains et les chercheurs académiques peuvent auditer de manière indépendante le code source actif directement via nos canaux de dépôt officiels.',
    finalBeforeLink:
      'Pour les premières versions des livres blancs et les développements en direct au niveau du code, veuillez consulter nos dépôts ou suivre les mises à jour fondamentales via ',
    githubLinkText: 'ifinta sur GitHub',
    finalAfterLink:
      ' ou sur nos réseaux sociaux officiels. Une fois le processus d’examen MiCA terminé, le whitepaper sera republié ici et l’ensemble de la plateforme web sera mis à jour en conséquence. D’ici là, seul le présent avis constitue la déclaration juridiquement contraignante de l’émetteur. Tout autre texte antérieur subsistant sur cette plateforme est conservé strictement pour des raisons historiques afin de documenter nos engagements initiaux envers la communauté. La mise en œuvre de MiCA est une décision réglementaire pertinente qui a suscité une analyse approfondie au sein de notre équipe, et nous publierons nos réponses formelles en temps voulu.',
    copyright: '© 2024 Iceberg Protocol Development Team. Built on Stellar.',
  },
};
