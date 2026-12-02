export type MotivationId = 'energy' | 'health' | 'sleep' | 'focus' | 'mood';

export interface MotivationCategory {
  id: MotivationId;
  label: string;
  title: string;
  sub: string;
  emoji: string;
}

export interface Habit {
  id: number;
  motivationId: MotivationId;
  title: string;
  category: string;
  benefit: string;
  icon: string;
  coins: number;
  completed: boolean;
}

export type CatalogHabit = Omit<Habit, 'completed'>;

export const MOTIVATION_CATEGORIES: MotivationCategory[] = [
  {
    id: 'energy',
    label: 'Energie zilnică',
    title: 'Să am mai multă energie pe parcursul zilei',
    sub: 'Fără oboseala aceea de la prânz',
    emoji: '⚡',
  },
  {
    id: 'health',
    label: 'Grijă de corp',
    title: 'Să am mai multă grijă de corpul meu',
    sub: 'Mișcare ușoară, postură și alimentație echilibrată',
    emoji: '💚',
  },
  {
    id: 'sleep',
    label: 'Somn odihnitor',
    title: 'Să dorm mai bine și să mă trezesc odihnit',
    sub: 'O seară mai liniștită, fără ecrane târzii',
    emoji: '🌙',
  },
  {
    id: 'focus',
    label: 'Focus și ordine',
    title: 'Să îmi pun ordine în gânduri și în program',
    sub: 'Mai puțină agitație, mai multă claritate',
    emoji: '🧠',
  },
  {
    id: 'mood',
    label: 'Stare de bine',
    title: 'Să reduc stresul și să mă bucur de lucruri mici',
    sub: 'Pauze scurte și conexiune cu cei dragi',
    emoji: '🌿',
  },
];

export const ALL_HABITS_CATALOG: CatalogHabit[] = [
  // ==========================================
  // 1. STRICT PENTRU ENERGIE ZILNICĂ (8 obiceiuri)
  // ==========================================
  {
    id: 101,
    motivationId: 'energy',
    title: 'Beau un pahar mare cu apă imediat după ce mă trezesc',
    category: 'Energie zilnică',
    benefit: 'Rehidratează corpul după somn și îți pornește vitalitatea',
    icon: '💧',
    coins: 10,
  },
  {
    id: 102,
    motivationId: 'energy',
    title: 'Ies 10 minute la lumină naturală în prima oră după trezire',
    category: 'Energie zilnică',
    benefit: 'Oprește melatonina dimineața și îți dă un boost natural de energie',
    icon: '☀️',
    coins: 15,
  },
  {
    id: 103,
    motivationId: 'energy',
    title: 'Mănânc un mic dejun cu proteine (ouă, iaurt grecesc sau nuci)',
    category: 'Energie zilnică',
    benefit: 'Menține glicemia stabilă și previne căderea de energie la prânz',
    icon: '🍳',
    coins: 15,
  },
  {
    id: 104,
    motivationId: 'energy',
    title: 'Aștept 45 de minute după trezire înainte de prima cafea',
    category: 'Energie zilnică',
    benefit: 'Eviți oboseala bruscă de după-amiază când trece efectul cofeinei',
    icon: '☕',
    coins: 15,
  },
  {
    id: 105,
    motivationId: 'energy',
    title: 'Fac o plimbare alertă de 15 minute după masa de prânz',
    category: 'Energie zilnică',
    benefit: 'Previne somnolența de după masă și oxigenează creierul',
    icon: '🚶‍♂️',
    coins: 20,
  },
  {
    id: 106,
    motivationId: 'energy',
    title: 'Înlocuiesc o gustare dulce cu un fruct și o mână de migdale',
    category: 'Energie zilnică',
    benefit: 'Oferă energie constantă fără oscilații bruște de zahăr',
    icon: '🍎',
    coins: 15,
  },
  {
    id: 107,
    motivationId: 'energy',
    title: 'Aerisesc camera în care lucrez timp de 5 minute la prânz',
    category: 'Energie zilnică',
    benefit: 'Aerul proaspăt alungă senzația de cap greu și moleșeală',
    icon: '🌬️',
    coins: 10,
  },
  {
    id: 108,
    motivationId: 'energy',
    title: 'Beau o sticlă întreagă de apă până la ora 16:00',
    category: 'Energie zilnică',
    benefit: 'Combate oboseala ascunsă cauzată de deshidratarea ușoară',
    icon: '🫗',
    coins: 15,
  },

  // ==========================================
  // 2. STRICT PENTRU GRIJĂ DE CORP (8 obiceiuri)
  // ==========================================
  {
    id: 201,
    motivationId: 'health',
    title: 'Fac 10 minute de stretching pentru spate, gât și umeri',
    category: 'Grijă de corp',
    benefit: 'Elimină rigiditatea musculară acumulată din statul pe scaun',
    icon: '🧘‍♀️',
    coins: 15,
  },
  {
    id: 202,
    motivationId: 'health',
    title: 'Adaug o porție de legume proaspete la masa de prânz sau cină',
    category: 'Grijă de corp',
    benefit: 'Aport natural de fibre, vitamine și antioxidanți',
    icon: '🥗',
    coins: 15,
  },
  {
    id: 203,
    motivationId: 'health',
    title: 'Urc pe scări în loc să iau liftul cel puțin o dată azi',
    category: 'Grijă de corp',
    benefit: 'Antrenament scurt și eficient pentru picioare și inimă',
    icon: '🪜',
    coins: 10,
  },
  {
    id: 204,
    motivationId: 'health',
    title: 'Fac 15 minute de exerciții ușoare acasă (yoga sau mobilitate)',
    category: 'Grijă de corp',
    benefit: 'Îți menține corpul flexibil și tonifiat fără să mergi la sală',
    icon: '💪',
    coins: 20,
  },
  {
    id: 205,
    motivationId: 'health',
    title: 'Îmi verific postura la birou și îmi îndrept spatele de 3 ori azi',
    category: 'Grijă de corp',
    benefit: 'Previne durerile lombare și tensiunea din zona cervicală',
    icon: '🪑',
    coins: 10,
  },
  {
    id: 206,
    motivationId: 'health',
    title: 'Înlocuiesc sucurile carbogazoase cu apă sau ceai neîndulcit',
    category: 'Grijă de corp',
    benefit: 'Reduci zahărul inutil și protejezi sănătatea metabolică',
    icon: '🍵',
    coins: 15,
  },
  {
    id: 207,
    motivationId: 'health',
    title: 'Mă ridic de pe scaun 2–3 minute la fiecare oră de stat la birou',
    category: 'Grijă de corp',
    benefit: 'Activează circulația în picioare și reduce sedentarismul',
    icon: '🧍',
    coins: 10,
  },
  {
    id: 208,
    motivationId: 'health',
    title: 'Merg pe jos cel puțin 20 de minute în ritm susținut',
    category: 'Grijă de corp',
    benefit: 'Susține sănătatea inimii, articulațiilor și tonusul fizic',
    icon: '👟',
    coins: 20,
  },

  // ==========================================
  // 3. STRICT PENTRU SOMN ODIHNITOR (8 obiceiuri)
  // ==========================================
  {
    id: 301,
    motivationId: 'sleep',
    title: 'Las telefonul și laptopul deoparte cu 30 de minute înainte de somn',
    category: 'Somn odihnitor',
    benefit: 'Reduce lumina albastră și pregătește creierul de culcare',
    icon: '📵',
    coins: 25,
  },
  {
    id: 302,
    motivationId: 'sleep',
    title: 'Aerisesc dormitorul 10 minute înainte să mă bag în pat',
    category: 'Somn odihnitor',
    benefit: 'Temperatura puțin mai răcoroasă favorizează un somn profund',
    icon: '🪟',
    coins: 10,
  },
  {
    id: 303,
    motivationId: 'sleep',
    title: 'Nu mai beau cafea sau băuturi cu cofeină după ora 15:00',
    category: 'Somn odihnitor',
    benefit: 'Lasă sistemul nervos să se liniștească complet până seara',
    icon: '🚫',
    coins: 15,
  },
  {
    id: 304,
    motivationId: 'sleep',
    title: 'Beau o cană de ceai cald de mușețel, tei sau lavandă seara',
    category: 'Somn odihnitor',
    benefit: 'Creează un ritual calm care pregătește corpul de odihnă',
    icon: '🫖',
    coins: 10,
  },
  {
    id: 305,
    motivationId: 'sleep',
    title: 'Iau o cină ușoară cu cel puțin 2–3 ore înainte de culcare',
    category: 'Somn odihnitor',
    benefit: 'Corpul se odihnește peste noapte în loc să depună efort digestiv',
    icon: '🥣',
    coins: 15,
  },
  {
    id: 306,
    motivationId: 'sleep',
    title: 'Pun telefonul la încărcat departe de pat (nu pe noptieră)',
    category: 'Somn odihnitor',
    benefit: 'Eviți verificarea reflexă a notificărilor noaptea și dimineața',
    icon: '🔌',
    coins: 20,
  },
  {
    id: 307,
    motivationId: 'sleep',
    title: 'Mă pun în pat la aproximativ aceeași oră ca aseară',
    category: 'Somn odihnitor',
    benefit: 'Stabilizează ceasul biologic și face trezirea mult mai ușoară',
    icon: '⏰',
    coins: 20,
  },
  {
    id: 308,
    motivationId: 'sleep',
    title: 'Fac 3 minute de respirație lentă întins în pat înainte să adorm',
    category: 'Somn odihnitor',
    benefit: 'Scade pulsul și eliberează tensiunea acumulată peste zi',
    icon: '🌙',
    coins: 15,
  },

  // ==========================================
  // 4. STRICT PENTRU FOCUS ȘI ORDINE (8 obiceiuri)
  // ==========================================
  {
    id: 401,
    motivationId: 'focus',
    title: 'Îmi notez cele mai importante 3 lucruri de făcut azi',
    category: 'Focus și ordine',
    benefit: 'Îți clarifică direcția și evită sentimentul că ai prea multe pe cap',
    icon: '📝',
    coins: 15,
  },
  {
    id: 402,
    motivationId: 'focus',
    title: 'Lucrez 25 de minute la un singur task cu notificările pe silențios',
    category: 'Focus și ordine',
    benefit: 'Antrenează concentrarea fără întreruperi constante',
    icon: '🎯',
    coins: 20,
  },
  {
    id: 403,
    motivationId: 'focus',
    title: 'Îmi fac patul imediat după ce mă trezesc',
    category: 'Focus și ordine',
    benefit: 'Primul mic lucru dus la bun sfârșit îți dă tonul pentru toată ziua',
    icon: '🛏️',
    coins: 10,
  },
  {
    id: 404,
    motivationId: 'focus',
    title: 'Îmi eliberez biroul sau masa de lucru timp de 3 minute',
    category: 'Focus și ordine',
    benefit: 'Un spațiu ordonat reduce agitația vizuală și crește claritatea',
    icon: '🗂️',
    coins: 10,
  },
  {
    id: 405,
    motivationId: 'focus',
    title: 'Nu verific telefonul în primele 20 de minute după trezire',
    category: 'Focus și ordine',
    benefit: 'Îți începi ziua cu gândurile tale, nu cu știri și mesaje',
    icon: '🧘',
    coins: 20,
  },
  {
    id: 406,
    motivationId: 'focus',
    title: 'Rezolv acum un lucru mic care durează sub 2 minute',
    category: 'Focus și ordine',
    benefit: 'Scapi rapid de amânări care îți ocupă inutil memoria',
    icon: '⚡',
    coins: 10,
  },
  {
    id: 407,
    motivationId: 'focus',
    title: 'Îmi pregătesc de seara hainele sau geanta pentru a doua zi',
    category: 'Focus și ordine',
    benefit: 'Dimineți mult mai calme, fără grabă și decizii inutile',
    icon: '🎒',
    coins: 15,
  },
  {
    id: 408,
    motivationId: 'focus',
    title: 'Fac o scurtă recapitulare de 5 minute la finalul zilei',
    category: 'Focus și ordine',
    benefit: 'Închizi mental ziua de lucru și vezi concret ce ai realizat',
    icon: '✅',
    coins: 15,
  },

  // ==========================================
  // 5. STRICT PENTRU STARE DE BINE (8 obiceiuri)
  // ==========================================
  {
    id: 501,
    motivationId: 'mood',
    title: 'Iau 5 minute de liniște totală, fără telefon, muzică sau ecrane',
    category: 'Stare de bine',
    benefit: 'Calmează sistemul nervos și reduce supraîncărcarea zilnică',
    icon: '🌿',
    coins: 15,
  },
  {
    id: 502,
    motivationId: 'mood',
    title: 'Scriu 3 lucruri pentru care sunt recunoscător azi',
    category: 'Stare de bine',
    benefit: 'Mută atenția de pe griji pe lucrurile bune care există deja',
    icon: '📔',
    coins: 15,
  },
  {
    id: 503,
    motivationId: 'mood',
    title: 'Sun sau dau un mesaj sincer unui prieten sau cuiva din familie',
    category: 'Stare de bine',
    benefit: 'Legătura cu oamenii dragi este cel mai bun antidot împotriva stresului',
    icon: '📞',
    coins: 15,
  },
  {
    id: 504,
    motivationId: 'mood',
    title: 'Ascult o melodie preferată fără să fac nimic altceva în paralel',
    category: 'Stare de bine',
    benefit: 'Îți schimbă instantaneu starea de spirit și relaxează mintea',
    icon: '🎧',
    coins: 10,
  },
  {
    id: 505,
    motivationId: 'mood',
    title: 'Îmi acord 15 minute pentru un hobby care îmi face plăcere',
    category: 'Stare de bine',
    benefit: 'Îți aduce bucurie simplă dincolo de obligațiile zilnice',
    icon: '🎨',
    coins: 15,
  },
  {
    id: 506,
    motivationId: 'mood',
    title: 'Fac o plimbare scurtă în parc sau printre copaci, fără grabă',
    category: 'Stare de bine',
    benefit: 'Natura scade nivelul de stres și îți limpezește gândurile',
    icon: '🌳',
    coins: 20,
  },
  {
    id: 507,
    motivationId: 'mood',
    title: 'Citesc 10 pagini dintr-o carte care mă relaxează',
    category: 'Stare de bine',
    benefit: 'Te deconectează de la agitația zilnică și îți liniștește mintea',
    icon: '📖',
    coins: 20,
  },
  {
    id: 508,
    motivationId: 'mood',
    title: 'Îmi vorbesc cu blândețe și îmi recunosc un efort făcut azi',
    category: 'Stare de bine',
    benefit: 'Reduce autocritica și îți întărește încrederea în tine',
    icon: '💛',
    coins: 10,
  },
];