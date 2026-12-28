import type { Locale } from '../routes';

export interface AllocationContent {
  title: string;
  heading: string;
  body: string;
}

export const ALLOCATION_CONTENT: Record<Locale, AllocationContent> = {
  en: {
    title: 'Zsozso-Allocation',
    heading: 'Allocation:',
    body: 'About the early allocation check the saved, well versioned documentation and the actual holders reachable through joined open ledgers...',
  },
  hu: {
    title: 'Zsozso-Allokáció',
    heading: 'Allokáció:',
    body: 'A korai allokációról tájékozódj a mentett, jól verziózott dokumentációból, valamint a kapcsolódó nyílt főkönyveken keresztül elérhető aktuális tulajdonosok listájából...',
  },
  de: {
    title: 'Zsozso-Zuteilung',
    heading: 'Zuteilung:',
    body: 'Informationen zur frühen Zuteilung finden Sie in der gespeicherten, sauber versionierten Dokumentation sowie bei den aktuellen Haltern, die über verbundene offene Ledger erreichbar sind...',
  },
  es: {
    title: 'Zsozso-Asignación',
    heading: 'Asignación:',
    body: 'Para conocer la asignación inicial, consulta la documentación guardada y debidamente versionada, así como los titulares actuales accesibles a través de los libros mayores abiertos conectados...',
  },
  fr: {
    title: 'Zsozso-Allocation',
    heading: 'Allocation :',
    body: 'Concernant l’allocation initiale, consultez la documentation sauvegardée et correctement versionnée ainsi que les détenteurs actuels accessibles via les registres ouverts connectés...',
  },
};
