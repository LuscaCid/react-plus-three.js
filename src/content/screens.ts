import type { Localized } from '@/lib/types'

/* -------------------------------------------------------------------------
   Product captures, kept apart from products.ts on purpose: the show reel
   near the top of the page needs them right away, while products.ts pulls in
   both architecture specs and belongs to the lazily loaded Products chunk.
   ------------------------------------------------------------------------- */

export interface ProductScreenshot {
  /** Path under public/, e.g. /products/plune/editor.webp */
  src: string
  alt: Localized
  /** Shown in the address bar above the image. */
  label: Localized
  /** Intrinsic size, so the slot reserves the right box and nothing shifts. */
  width: number
  height: number
}

export const pluneScreens: ProductScreenshot[] = [
  {
    src: '/products/plune/plune-diag.webp',
    label: {
      pt: 'plune.app.br · editor de fluxo',
      en: 'plune.app.br · flow editor',
    },
    alt: {
      pt: 'Editor de fluxo do Plune numa aprovação de compras: regra condicional de valor, aprovação da gestão, um nó de IA que classifica a urgência e um webhook que registra o pedido no ERP.',
      en: 'Plune flow editor on a purchase approval: a value rule, management approval, an AI node that classifies urgency and a webhook that files the order in the ERP.',
    },
    width: 3200,
    height: 1800,
  },
  {
    src: '/products/plune/plune-nocode-form.webp',
    label: {
      pt: 'plune.app.br · construtor de formulários',
      en: 'plune.app.br · form builder',
    },
    alt: {
      pt: 'Construtor de formulários do Plune editando uma solicitação de compra: seções arrastáveis, campos de texto, número, moeda, data, referência a outro formulário e o código de cada registro.',
      en: 'Plune form builder editing a purchase request: draggable sections, text, number, currency, date, a reference to another form and the per-record code.',
    },
    width: 3200,
    height: 1800,
  },
]

export const myweddingScreens: ProductScreenshot[] = [
  {
    src: '/products/mywedding/mywedding-preview.webp',
    label: {
      pt: 'mywedding.app.br · site do casal',
      en: 'mywedding.app.br · couple site',
    },
    alt: {
      pt: 'Preview do site de um casal no MyWedding: capa com save the date, contagem regressiva, foto do casal e os botões de confirmar presença e ver o evento.',
      en: 'Preview of a couple site in MyWedding: save-the-date cover, countdown, the couple photo and the buttons to confirm attendance and see the event.',
    },
    width: 1600,
    height: 759,
  },
  {
    src: '/products/mywedding/mywedding-dashboard.webp',
    label: {
      pt: 'mywedding.app.br · painel dos noivos',
      en: 'mywedding.app.br · couple dashboard',
    },
    alt: {
      pt: 'Painel dos noivos no MyWedding: status de publicação com o número da versão, data do casamento, contadores de convidados e confirmações, e o gráfico de respostas de RSVP.',
      en: 'MyWedding couple dashboard: publication status with the version number, wedding date, guest and confirmation counters, and the RSVP response chart.',
    },
    width: 1600,
    height: 755,
  },
]

/** What the show reel needs about each product, and nothing more. */
export const reel = [
  {
    id: 'plune',
    name: 'Plune',
    status: { pt: 'Em produção', en: 'In production' } satisfies Localized,
    shot: pluneScreens[0],
  },
  {
    id: 'mywedding',
    name: 'MyWedding',
    status: { pt: 'Em produção', en: 'In production' } satisfies Localized,
    shot: myweddingScreens[0],
  },
]
