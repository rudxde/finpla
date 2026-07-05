import {
  BankTransferDemo,
  BudgetDemo,
  BudgetTransactionDemo,
  ChurchOverviewDemo,
  DemoNavItem,
  DonationAdminDemo,
  DonationCaseDemo,
  DonationReceiptDemo,
  ExpenseDemo,
  Metric,
  ReceiptSubmissionDemo
} from './demo.models';

export const demoNavItems: DemoNavItem[] = [
  {
    label: 'Demo Hub',
    description: 'Ablauf für die Präsentation',
    route: '/',
    icon: 'dashboard'
  },
  {
    label: 'Gemeinde: Ausgaben',
    description: 'Budgets, Ausgaben, Freigaben',
    route: '/gemeinde/ausgaben',
    icon: 'expense'
  },
  {
    label: 'Belege einreichen',
    description: 'Einfacher Erstattungsfluss',
    route: '/gemeinde/belege',
    icon: 'receipt'
  },
  {
    label: 'Bankabgleich',
    description: 'Konto syncen und Belege zuordnen',
    route: '/gemeinde/bank',
    icon: 'bank'
  },
  {
    label: 'Spenden',
    description: 'Zuordnung und Bescheinigungen',
    route: '/spenden',
    icon: 'donation'
  },
  {
    label: 'Vereinigung',
    description: 'Aggregierte Steuerung und Prüfspur',
    route: '/vereinigung',
    icon: 'association'
  }
];

export const initialExpense: ExpenseDemo = {
  id: 'AUS-2026-0142',
  submitter: 'Mara Schneider',
  vendor: 'Medientechnik Nord',
  amount: 348.9,
  budget: 'Jugend',
  status: 'Eingereicht',
  receiptStatus: 'Beleg erkannt',
  allocation: [
    { purpose: 'Jugendspende', amount: 120 },
    { purpose: 'Allgemeine Spende', amount: 228.9 }
  ]
};

export const budgets: BudgetDemo[] = [
  {
    id: 'budget-youth',
    name: 'Jugend',
    owner: 'Freikirche Nordstadt',
    period: '2026',
    responsible: 'Nora Stein',
    limit: 18000,
    used: 10320,
    committed: 1380,
    available: 6300,
    purposes: ['Jugendspende', 'Allgemeine Spende', 'Gemeindehaushalt'],
    status: 'Aktiv'
  },
  {
    id: 'budget-tech',
    name: 'Technik',
    owner: 'Freikirche Nordstadt',
    period: '2026',
    responsible: 'Leon Martens',
    limit: 12000,
    used: 8920,
    committed: 2140,
    available: 940,
    purposes: ['Technik', 'Allgemeine Spende'],
    status: 'Warnung'
  },
  {
    id: 'budget-rent',
    name: 'Miete und Nebenkosten',
    owner: 'Freikirche Nordstadt',
    period: '2026',
    responsible: 'Kassenwart',
    limit: 42000,
    used: 24500,
    committed: 3500,
    available: 14000,
    purposes: ['Gemeindehaushalt'],
    status: 'Aktiv'
  },
  {
    id: 'budget-mission',
    name: 'Mission',
    owner: 'Freikirche Nordstadt',
    period: '2026',
    responsible: 'Sara Vogel',
    limit: 22000,
    used: 13750,
    committed: 500,
    available: 7750,
    purposes: ['Mission', 'Allgemeine Spende'],
    status: 'Aktiv'
  },
  {
    id: 'budget-community',
    name: 'Gemeindebetrieb',
    owner: 'Freikirche Nordstadt',
    period: '2026',
    responsible: 'Kassenwart',
    limit: 28000,
    used: 21100,
    committed: 900,
    available: 6000,
    purposes: ['Gemeindehaushalt', 'Allgemeine Spende'],
    status: 'Aktiv'
  }
];

export const budgetTransactions: BudgetTransactionDemo[] = [
  {
    id: 'AUS-2026-0142',
    budgetId: 'budget-youth',
    date: '2026-07-02',
    submitter: 'Mara Schneider',
    vendor: 'Medientechnik Nord',
    description: 'Mikrofone Jugendfreizeit',
    amount: 348.9,
    purpose: 'Jugendspende',
    status: 'In Prüfung',
    payoutStatus: 'Offen',
    receiptFile: 'rechnung-0142.pdf',
    exported: false
  },
  {
    id: 'AUS-2026-0137',
    budgetId: 'budget-youth',
    date: '2026-06-28',
    submitter: 'Tim Bauer',
    vendor: 'Bahn AG',
    description: 'Gruppentickets Jugendtag',
    amount: 612.4,
    purpose: 'Allgemeine Spende',
    status: 'Freigegeben',
    payoutStatus: 'Vorbereitet',
    receiptFile: 'tickets.pdf',
    exported: false
  },
  {
    id: 'AUS-2026-0120',
    budgetId: 'budget-youth',
    date: '2026-06-10',
    submitter: 'Nora Stein',
    vendor: 'Freizeitheim Seehof',
    description: 'Anzahlung Wochenende',
    amount: 1200,
    purpose: 'Jugendspende',
    status: 'Exportiert',
    payoutStatus: 'Ausgezahlt',
    receiptFile: 'anzahlung-seehof.pdf',
    exported: true
  },
  {
    id: 'AUS-2026-0151',
    budgetId: 'budget-tech',
    date: '2026-07-04',
    submitter: 'Leon Martens',
    vendor: 'Audiohaus',
    description: 'Mischpult Reparatur',
    amount: 780,
    purpose: 'Technik',
    status: 'Klärfall',
    payoutStatus: 'Offen',
    receiptFile: 'audiohaus.pdf',
    exported: false
  },
  {
    id: 'AUS-2026-0118',
    budgetId: 'budget-rent',
    date: '2026-06-01',
    submitter: 'Kassenwart',
    vendor: 'Immobilien Kontor',
    description: 'Monatsmiete Juni',
    amount: 3500,
    purpose: 'Gemeindehaushalt',
    status: 'Ausgezahlt',
    payoutStatus: 'Ausgezahlt',
    receiptFile: 'miete-juni.pdf',
    exported: true
  },
  {
    id: 'AUS-2026-0149',
    budgetId: 'budget-mission',
    date: '2026-07-03',
    submitter: 'Sara Vogel',
    vendor: 'Missionswerk Mitte',
    description: 'Projektzuschuss Juli',
    amount: 1500,
    purpose: 'Mission',
    status: 'Eingereicht',
    payoutStatus: 'Offen',
    receiptFile: 'projektzuschuss.pdf',
    exported: false
  }
];

export const submittedReceipts: ReceiptSubmissionDemo[] = [
  {
    id: 'BEL-2026-0031',
    fileName: 'baumarkt-farbe.pdf',
    vendor: 'Bauzentrum Hoffmann',
    amount: 86.45,
    receiptDate: '2026-06-30',
    budgetId: 'budget-community',
    purpose: 'Gemeindehaushalt',
    note: 'Farbe für Kinderraum',
    submittedAt: '2026-07-01',
    status: 'Freigegeben',
    payoutStatus: 'Ausgezahlt'
  },
  {
    id: 'BEL-2026-0037',
    fileName: 'snacks-jugend.jpg',
    vendor: 'Supermarkt Nord',
    amount: 42.3,
    receiptDate: '2026-07-03',
    budgetId: 'budget-youth',
    purpose: 'Jugendspende',
    note: 'Snacks Jugendabend',
    submittedAt: '2026-07-03',
    status: 'In Prüfung',
    payoutStatus: 'Offen'
  }
];

export const bankTransfers: BankTransferDemo[] = [
  {
    id: 'BNK-2026-1042',
    bookingDate: '2026-07-05',
    accountName: 'Gemeindekonto',
    counterparty: 'Bauzentrum Hoffmann',
    remittance: 'Erstattung BEL-2026-0031 Farbe Kinderraum',
    amount: -86.45,
    direction: 'Ausgang',
    status: 'Empfohlen',
    suggestedReceiptIds: ['BEL-2026-0031'],
    matchedReceiptIds: [],
    confidence: 97
  },
  {
    id: 'BNK-2026-1043',
    bookingDate: '2026-07-05',
    accountName: 'Gemeindekonto',
    counterparty: 'Supermarkt Nord',
    remittance: 'Snacks Jugendabend',
    amount: -42.3,
    direction: 'Ausgang',
    status: 'Empfohlen',
    suggestedReceiptIds: ['BEL-2026-0037'],
    matchedReceiptIds: [],
    confidence: 89
  },
  {
    id: 'BNK-2026-1044',
    bookingDate: '2026-07-04',
    accountName: 'Gemeindekonto',
    counterparty: 'Mara Schneider',
    remittance: 'Sammelerstattung Jugendmaterial und Fahrtkosten',
    amount: -128.75,
    direction: 'Ausgang',
    status: 'Unklar',
    suggestedReceiptIds: ['BEL-2026-0031', 'BEL-2026-0037'],
    matchedReceiptIds: [],
    confidence: 61
  },
  {
    id: 'BNK-2026-1045',
    bookingDate: '2026-07-03',
    accountName: 'Gemeindekonto',
    counterparty: 'Vereinigung Freikirchen',
    remittance: 'Umbuchung Rücklage Bauprojekt',
    amount: -500,
    direction: 'Ausgang',
    status: 'Neu',
    suggestedReceiptIds: [],
    matchedReceiptIds: [],
    confidence: 0
  },
  {
    id: 'BNK-2026-1046',
    bookingDate: '2026-07-02',
    accountName: 'Spendeneingang',
    counterparty: 'Jonas Weber',
    remittance: 'SP-JUG-75-0426',
    amount: 75,
    direction: 'Eingang',
    status: 'Neu',
    suggestedReceiptIds: [],
    matchedReceiptIds: [],
    confidence: 0
  }
];

export const donationCases: DonationCaseDemo[] = [
  {
    id: 'SP-2026-0501',
    sender: 'Jonas Weber',
    amount: 75,
    purposeHint: 'JGD SOMMER',
    confidence: 'Eindeutig',
    status: 'Automatisch zugeordnet'
  },
  {
    id: 'SP-2026-0502',
    sender: 'Unbekannter Absender',
    amount: 300,
    purposeHint: 'Spende',
    confidence: 'Unklar',
    status: 'Klärfall'
  }
];

export const donationAdminRows: DonationAdminDemo[] = [
  {
    id: 'SP-2026-0501',
    date: '2026-07-01',
    donorName: 'Jonas Weber',
    sender: 'Jonas Weber',
    amount: 75,
    paymentMethod: 'Überweisung',
    detectedPurpose: 'Jugendarbeit',
    selectedPurpose: 'Jugendarbeit',
    confidence: 'Eindeutig',
    receiptRequested: true,
    status: 'Zugeordnet',
    address: 'Hauptstrasse 12, 20095 Hamburg',
    phone: '+49 40 123456',
    note: 'Referenz exakt erkannt.'
  },
  {
    id: 'SP-2026-0502',
    date: '2026-07-02',
    donorName: 'Unbekannt',
    sender: 'Unbekannter Absender',
    amount: 300,
    paymentMethod: 'Überweisung',
    detectedPurpose: 'Allgemeine Spende',
    selectedPurpose: 'Allgemeine Spende',
    confidence: 'Unklar',
    receiptRequested: false,
    status: 'Klärfall',
    address: '',
    phone: '',
    note: 'Verwendungszweck nur "Spende".'
  },
  {
    id: 'SP-2026-0503',
    date: '2026-07-03',
    donorName: 'Lea Beispiel',
    sender: 'PayPal Checkout',
    amount: 120,
    paymentMethod: 'PayPal',
    detectedPurpose: 'Mission',
    selectedPurpose: 'Mission',
    confidence: 'Wahrscheinlich',
    receiptRequested: true,
    status: 'Bescheinigung offen',
    address: 'Parkweg 8, 30159 Hannover',
    phone: '+49 511 987654',
    note: 'PayPal Rückmeldung passt zur Spendenabsicht.'
  },
  {
    id: 'SP-2026-0504',
    date: '2026-07-04',
    donorName: 'Familie Kruger',
    sender: 'Familie Kruger',
    amount: 450,
    paymentMethod: 'Überweisung',
    detectedPurpose: 'Bauprojekt',
    selectedPurpose: 'Bauprojekt',
    confidence: 'Eindeutig',
    receiptRequested: true,
    status: 'Zugeordnet',
    address: 'Lindenallee 4, 28195 Bremen',
    phone: '+49 421 555000',
    note: 'Kampagnenreferenz erkannt.'
  }
];

export const donationReceipts: DonationReceiptDemo[] = [
  {
    id: 'ZWB-2026-0008',
    donorName: 'Jonas Weber',
    donationIds: ['SP-2026-0501'],
    amount: 75,
    mode: 'Einzelbescheinigung',
    status: 'Erstellt',
    createdAt: '2026-07-02'
  }
];

export const associationMetrics: Metric[] = [
  {
    label: 'Gemeinden im Blick',
    value: '18',
    detail: '17 ohne kritische Risiken',
    tone: 'success'
  },
  {
    label: 'Offene Freigaben',
    value: '42',
    detail: '9 älter als 7 Tage',
    tone: 'warning'
  },
  {
    label: 'Unklare Spenden',
    value: '11',
    detail: 'Donor-Daten geschützt',
    tone: 'info'
  },
  {
    label: 'Monatsabschlusse',
    value: '14/18',
    detail: '4 Gemeinden mit Restpunkten',
    tone: 'neutral'
  }
];

export const churchOverview: ChurchOverviewDemo[] = [
  {
    name: 'Freikirche Nordstadt',
    city: 'Hamburg',
    balance: '84.200 EUR',
    openApprovals: 3,
    missingReceipts: 1,
    unclearDonations: 2,
    closeStatus: 'Fast fertig'
  },
  {
    name: 'Gemeinde Am Park',
    city: 'Hannover',
    balance: '52.740 EUR',
    openApprovals: 0,
    missingReceipts: 0,
    unclearDonations: 1,
    closeStatus: 'Abgeschlossen'
  },
  {
    name: 'Christus Gemeinde West',
    city: 'Bremen',
    balance: '39.115 EUR',
    openApprovals: 6,
    missingReceipts: 4,
    unclearDonations: 3,
    closeStatus: 'Risiko'
  }
];
