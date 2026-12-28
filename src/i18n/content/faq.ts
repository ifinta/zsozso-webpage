import type { Locale } from '../routes';

export interface FaqEntry {
  url: string;
  question: string;
  answerLabel: string;
}

export interface FaqLocaleContent {
  title: string;
  heading: string;
  note: string;
  items: readonly FaqEntry[];
  footer: string;
}

// Original 14 URLs in exact original order (11 HU-origin first, then 3 EN-origin)
const FAQ_URLS = [
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvfcx3vgc2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvfmsslkk2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgfah5vk2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgllzum22m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgpveqds2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgsmpnts2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgx3g7q22m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvgzzfyqs2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvh4jx7hc2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvh6is6222m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvhmrlvmk2m',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvhvtx5wk2m',
  'https://discord.gg/CvsGETXYJH',
  'https://bsky.app/profile/zsozsoonstellar.bsky.social/post/3mbvicrbqvs2m',
] as const;

function buildItems(
  pairs: readonly [string, string][]
): readonly FaqEntry[] {
  return FAQ_URLS.map((url, idx) => ({
    url,
    question: pairs[idx][0],
    answerLabel: pairs[idx][1],
  }));
}

export const FAQ_CONTENT: Record<Locale, FaqLocaleContent> = {
  en: {
    title: 'Zsozso-FAQ',
    heading: 'Frequently Asked Questions:',
    note: 'Note: The linked Bluesky posts contain questions and answers in Hungarian and English, while the content on this webpage is translated into English.',
    items: buildItems([
      ['What is the exchange rate of Zsozso pegged to?', 'Zsozso is not a stablecoin / fixed-rate currency....'],
      [
        'What should I use the secret code on the slip for?',
        'The "secret" controls authority over a Stellar network address...',
      ],
      [
        'Does Zsozso have a paper form?',
        'If you are holding an airdrop paper slip in your hand, that IS it. Well, a bit...',
      ],
      [
        'Why did I change zsozso.info to stellar.expert/explorer/... in the X profile?',
        'Because the latter address will remain accessible even if the website were lost...',
      ],
      [
        'Which app do we recommend for handling the paper slip?',
        'I will be brief. Mobile phones are not suitable for serious work; you would only strain your eyes. ...',
      ],
      [
        'What can you do with an already emptied Stellar account that still has a small amount of XLM?',
        'The Solar Stellar wallet app is old and has bugs too, but ...',
      ],
      [
        'Where should we store secrets, such as the secret key on the paper slip?',
        'I use Keepass2 with a USB stick...',
      ],
      [
        'Where can you buy USDC on Stellar?',
        'For example on the Stellar DEX. You buy ETH at a BTC ATM, ...',
      ],
      [
        'You mention and use many apps, yet still recommend working from home. Why?',
        'A mobile app is just a fallback solution on the street...',
      ],
      ['What useful things does the crypto world teach you?', 'Let me list them...'],
      [
        'What should we use all that Zsozso we bought for?',
        'I welcome ideas on Discord. In the old BTC world people reacted by saying...',
      ],
      ['How to buy XLM (Stellar Lumens) on Stellar?', 'Use stellarterm.com i.e. ...'],
      [
        'Can I participate in the airdrop?',
        'Visit our discord channel, please... I post there unclaimed accounts.',
      ],
      [
        'Why is Stellar a web3 system?',
        "An example. X (former twitter, a web2 app') will be constrained in Brasil ...",
      ],
    ]),
    footer: 'to be continued...',
  },
  hu: {
    title: 'Zsozso-GYIK',
    heading: 'Gyakran Ismételt Kérdések:',
    note: 'Megjegyzés: A hivatkozott Bluesky-bejegyzések magyar és angol nyelvű kérdéseket és válaszokat tartalmaznak, míg ezen a weboldalon a tartalom magyar nyelvre van lefordítva.',
    items: buildItems([
      ['Mihez kötött a Zsozso árfolyama?', 'A Zsozso nem stabil árfolyamú pénz....'],
      [
        'Mire használjam a cetlikén a titkos kódot?',
        'A "titok" egy Stellar network cím feletti rendelkezést szabályozza...',
      ],
      [
        'Van-e a Zsozso-nak papír formája?',
        'Ha egy airdrop-os cetlikét tartasz a kezedben, az AZ. Na ja, kissé...',
      ],
      [
        'Miért változtattam a zsozso.info-t stellar.expert/explorer/... -re az X profile-ban?',
        'Mert az utóbbi cím fennmarad akkor is, ha a weblap veszne...',
      ],
      [
        'Milyen app-ot javasolunk a cetlike feldolgozására?',
        'Rövid leszek. A mobil nem alkalmas komolyabb munkára, csak rontanád vele a szemed. ...',
      ],
      [
        'Mit tehetnek az amúgy már kiürített Stellar számlával, amelyen van még kis XLM?',
        'A solar stellar wallet app régi is, meg hibája is van, de ...',
      ],
      [
        'Hol tároljuk a titkokat, pl. a cetlikén lévő un. secret key-t?',
        'Én a Keepass2 -t használom usb stick-vel...',
      ],
      [
        'Hol lehet venni a Stellar-ra USDC-t?',
        'Például a Stellar DEX-en. Veszel egy BTC automatánál ETH-et, ...',
      ],
      [
        'Nagyon sok app-ot emleget, használ, de mégis otthoni munkát javasol. Miért?',
        'Az app az egy szükségmegoldás az uccán...',
      ],
      ['Mi hasznosra tanít meg a kripto világ?', 'Sorolom...'],
      [
        'Mire használjuk fel azt a sok sok Zsozso-t, amit vásároltunk?',
        'Várom a discordon az ötleteket. A régi BTC világban erre azt reagálták, hogy...',
      ],
      ['Hogyan vásárolhatok XLM-et (Stellar Lumens) a Stellar hálózaton?', 'Használd például a stellarterm.com-ot...'],
      [
        'Részt vehetek az airdropban?',
        'Látogass el a Discord-csatornánkra, kérlek... Ott teszem közzé a gazdátlan fiókokat.',
      ],
      [
        'Miért számít a Stellar web3 rendszernek?',
        'Egy példa: az X-et (korábban Twitter, egy web2 alkalmazás) korlátozni fogják Brazíliában ...',
      ],
    ]),
    footer: 'Folyt.köv. ...',
  },
  de: {
    title: 'Zsozso-FAQ',
    heading: 'Häufig gestellte Fragen (FAQ):',
    note: 'Hinweis: Die verlinkten Bluesky-Beiträge enthalten Fragen und Antworten auf Ungarisch und Englisch, während die Inhalte auf dieser Webseite ins Deutsche übersetzt sind.',
    items: buildItems([
      ['Woran ist der Wechselkurs von Zsozso gekoppelt?', 'Zsozso ist keine Währung mit stabilem Wechselkurs....'],
      [
        'Wofür soll ich den Geheimcode auf dem Zettel verwenden?',
        'Das „Geheimnis“ regelt die Verfügungsgewalt über eine Stellar-Network-Adresse...',
      ],
      [
        'Gibt es Zsozso in Papierform?',
        'Wenn du einen Airdrop-Zettel in der Hand hältst, ist DAS es. Nun ja, ein wenig...',
      ],
      [
        'Warum habe ich zsozso.info im X-Profil in stellar.expert/explorer/... geändert?',
        'Weil letztere Adresse auch dann bestehen bleibt, wenn die Webseite verloren ginge...',
      ],
      [
        'Welche App empfehlen wir für die Verarbeitung des Zettels?',
        'Ich fasse mich kurz. Ein Smartphone ist für ernsthafte Arbeit nicht geeignet, du würdest dir nur die Augen verderben. ...',
      ],
      [
        'Was kann man mit einem bereits geleerten Stellar-Konto tun, auf dem noch etwas XLM liegt?',
        'Die Solar-Stellar-Wallet-App ist sowohl alt als auch fehlerbehaftet, aber ...',
      ],
      [
        'Wo sollten wir Geheimnisse speichern, z. B. den sogenannten Secret Key auf dem Zettel?',
        'Ich benutze KeePass2 mit einem USB-Stick...',
      ],
      [
        'Wo kann man USDC für Stellar kaufen?',
        'Zum Beispiel auf der Stellar DEX. Man kauft an einem BTC-Automaten ETH, ...',
      ],
      [
        'Du erwähnst und nutzt viele Apps, empfiehlst aber dennoch die Arbeit von zu Hause. Warum?',
        'Die App ist nur eine Notlösung für unterwegs...',
      ],
      ['Welche nützlichen Dinge lehrt einen die Krypto-Welt?', 'Ich zähle sie auf...'],
      [
        'Wofür nutzen wir all die vielen Zsozso, die wir gekauft haben?',
        'Ich warte auf Ideen auf Discord. In der alten BTC-Welt reagierte man darauf mit...',
      ],
      ['Wie kauft man XLM (Stellar Lumens) auf Stellar?', 'Nutze z. B. stellarterm.com ...'],
      [
        'Kann ich am Airdrop teilnehmen?',
        'Bitte besuche unseren Discord-Kanal... Dort poste ich nicht beanspruchte Konten.',
      ],
      [
        'Warum ist Stellar ein Web3-System?',
        'Ein Beispiel: X (ehemals Twitter, eine Web2-App) wird in Brasilien eingeschränkt ...',
      ],
    ]),
    footer: 'Fortsetzung folgt...',
  },
  es: {
    title: 'Zsozso-FAQ',
    heading: 'Preguntas frecuentes (FAQ):',
    note: 'Nota: Las publicaciones enlazadas en Bluesky contienen preguntas y respuestas en húngaro e inglés, mientras que el contenido de esta página web está traducido al español.',
    items: buildItems([
      ['¿A qué está vinculado el tipo de cambio de Zsozso?', 'Zsozso no es una moneda de cotización estable....'],
      [
        '¿Para qué debo usar el código secreto de la papeleta?',
        'El «secreto» controla la disposición sobre una dirección de la red Stellar...',
      ],
      [
        '¿Tiene Zsozso una forma en papel?',
        'Si tienes una papeleta de airdrop en la mano, ESO es. Bueno, un poco...',
      ],
      [
        '¿Por qué cambié zsozso.info por stellar.expert/explorer/... en el perfil de X?',
        'Porque esta última dirección permanecerá incluso si la página web se perdiera...',
      ],
      [
        '¿Qué aplicación recomendamos para procesar la papeleta?',
        'Seré breve. El móvil no es adecuado para un trabajo serio; solo te cansaría la vista. ...',
      ],
      [
        '¿Qué se puede hacer con una cuenta Stellar ya vaciada en la que aún queda un poco de XLM?',
        'La aplicación Solar Stellar Wallet es antigua y tiene fallos, pero ...',
      ],
      [
        '¿Dónde guardamos los secretos, por ejemplo la clave secreta de la papeleta?',
        'Yo utilizo KeePass2 con una memoria USB...',
      ],
      [
        '¿Dónde se puede comprar USDC para Stellar?',
        'Por ejemplo, en el DEX de Stellar. Compras ETH en un cajero de BTC, ...',
      ],
      [
        'Mencionas y usas muchas apps, pero aun así recomiendas trabajar desde casa. ¿Por qué?',
        'La aplicación es solo una solución de emergencia en la calle...',
      ],
      ['¿Qué cosas útiles enseña el mundo cripto?', 'Las enumero...'],
      [
        '¿Para qué usaremos tantos Zsozso como hemos comprado?',
        'Espero ideas en Discord. En el viejo mundo de BTC la gente respondía diciendo...',
      ],
      ['¿Cómo comprar XLM (Stellar Lumens) en Stellar?', 'Usa por ejemplo stellarterm.com ...'],
      [
        '¿Puedo participar en el airdrop?',
        'Visita nuestro canal de Discord, por favor... Allí publico cuentas no reclamadas.',
      ],
      [
        '¿Por qué es Stellar un sistema web3?',
        'Un ejemplo: X (antes Twitter, una app web2) será restringida en Brasil ...',
      ],
    ]),
    footer: 'Continuará...',
  },
  fr: {
    title: 'Zsozso-FAQ',
    heading: 'Foire aux questions (FAQ) :',
    note: 'Remarque : Les publications Bluesky liées contiennent des questions et réponses en hongrois et en anglais, tandis que le contenu de cette page web est traduit en français.',
    items: buildItems([
      ['À quoi le cours du Zsozso est-il adossé ?', 'Le Zsozso n’est pas une monnaie à cours stable....'],
      [
        'À quoi dois-je utiliser le code secret figurant sur le billet ?',
        'Le « secret » contrôle la maîtrise d’une adresse sur le réseau Stellar...',
      ],
      [
        'Le Zsozso existe-t-il sous forme papier ?',
        'Si vous tenez un billet d’airdrop dans votre main, c’est ÇA. Bon, un peu...',
      ],
      [
        'Pourquoi ai-je remplacé zsozso.info par stellar.expert/explorer/... dans le profil X ?',
        'Parce que cette dernière adresse subsistera même si le site web venait à disparaître...',
      ],
      [
        'Quelle application recommandons-nous pour traiter le billet ?',
        'Je vais être bref. Le mobile n’est pas adapté à un travail sérieux, vous ne feriez que vous abîmer les yeux. ...',
      ],
      [
        'Que faire d’un compte Stellar déjà vidé qui contient encore un peu de XLM ?',
        'L’application Solar Stellar Wallet est ancienne et comporte des bogues, mais ...',
      ],
      [
        'Où stocker les secrets, par exemple la clé secrète inscrite sur le billet ?',
        'J’utilise KeePass2 avec une clé USB...',
      ],
      [
        'Où peut-on acheter de l’USDC sur Stellar ?',
        'Par exemple sur le Stellar DEX. Vous achetez de l’ETH à un distributeur BTC, ...',
      ],
      [
        'Vous mentionnez et utilisez beaucoup d’applications, mais vous recommandez quand même de travailler depuis chez soi. Pourquoi ?',
        'L’application n’est qu’une solution de secours dans la rue...',
      ],
      ['Quelles choses utiles le monde crypto apprend-il ?', 'Je les énumère...'],
      [
        'À quoi allons-nous utiliser tout ce Zsozso que nous avons acheté ?',
        'J’attends vos idées sur Discord. Dans l’ancien monde BTC, les gens répondaient que...',
      ],
      ['Comment acheter du XLM (Stellar Lumens) sur Stellar ?', 'Utilisez par exemple stellarterm.com ...'],
      [
        'Puis-je participer à l’airdrop ?',
        'Veuillez visiter notre canal Discord... J’y publie les comptes non réclamés.',
      ],
      [
        'Pourquoi Stellar est-il un système web3 ?',
        'Un exemple : X (anciennement Twitter, une application web2) va être restreint au Brésil ...',
      ],
    ]),
    footer: 'À suivre...',
  },
};
