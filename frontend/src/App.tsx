import { useState } from 'react';
import './App.css';

export interface Habit {
  id: number;
  title: string;
  category: string;
  benefit: string;
  icon: string;
  coins: number;
  completed: boolean;
}

const ALL_HABITS_CATALOG: Omit<Habit, 'completed'>[] = [
  {
    id: 1,
    title: 'Beau 2 litri de apă',
    category: 'Hidratare',
    benefit: 'Susține concentrarea și energia',
    icon: '💧',
    coins: 10,
  },
  {
    id: 2,
    title: 'Pauză de stretching 5 min',
    category: 'Flexibilitate',
    benefit: 'Detensionează spatele și gâtul',
    icon: '🧘',
    coins: 10,
  },
  {
    id: 3,
    title: 'Mers pe jos 20 min',
    category: 'Cardio',
    benefit: 'Activează circulația și inima',
    icon: '🚶',
    coins: 15,
  },
  {
    id: 4,
    title: 'Ridicat de pe scaun la fiecare oră',
    category: 'Postură',
    benefit: 'Combate sedentarismul la birou',
    icon: '🪑',
    coins: 10,
  },
  {
    id: 5,
    title: '10 genuflexiuni lângă birou',
    category: 'Forță',
    benefit: 'Tonifică musculatura picioarelor',
    icon: '🏋️',
    coins: 15,
  },
  {
    id: 6,
    title: 'Plimbare în aer liber 15 min',
    category: 'Cardio',
    benefit: 'Oxigenează creierul și reduce stresul',
    icon: '🌳',
    coins: 15,
  },
  {
    id: 7,
    title: 'Exerciții pentru spate și umeri',
    category: 'Postură',
    benefit: 'Corectează postura de la calculator',
    icon: '💪',
    coins: 10,
  },
  {
    id: 8,
    title: 'Urcat scările în loc de lift',
    category: 'Activ',
    benefit: 'Crește rezistența cardiovasculară',
    icon: '🪜',
    coins: 15,
  },
  {
    id: 9,
    title: '5 minute de respirație și relaxare',
    category: 'Mindfulness',
    benefit: 'Echilibrează ritmul cardiac',
    icon: '🌬️',
    coins: 10,
  },
  {
    id: 10,
    title: '15 minute de yoga ușoară',
    category: 'Flexibilitate',
    benefit: 'Îmbunătățește mobilitatea articulațiilor',
    icon: '✨',
    coins: 20,
  },
];

const INITIAL_HABITS: Habit[] = ALL_HABITS_CATALOG.slice(0, 5).map((habit, index) => ({
  ...habit,
  completed: index < 2,
}));

const HEALTH_TIPS = [
  'Statul pe scaun peste 6 ore încetinește circulația. Ridică-te 2–3 minute la fiecare oră!',
  'Chiar și o deshidratare ușoară de 1–2% îți poate scădea concentrarea și nivelul de energie.',
  'Organizația Mondială a Sănătății recomandă minimum 150 de minute de mișcare moderată pe săptămână.',
  'O plimbare de 10–15 minute după masă ajută la reglarea glicemiei și ușurează digestia.',
  'Regula 20-20-20: la fiecare 20 de minute la ecran, privește 20 de secunde la 6 metri distanță pentru a relaxa ochii.',
  'Când stai la laptop, păstrează ecranul la nivelul ochilor ca să eviți tensiunea din zona cervicală.',
  '3–5 minute de respirație profundă (inspir 4 secunde, expir 6 secunde) reduc rapid nivelul de cortizol (stres).',
  'Mersul alert antrenează inima, întărește articulațiile și stimulează eliberarea de endorfine.',
  'Întinderea pieptului și a umerilor compensează poziția aplecată din timpul lucrului la birou.',
  'Urcatul scărilor timp de câteva minute pe zi îți crește capacitatea cardiovasculară și tonusul muscular.',
];

export function App() {
  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [streak, setStreak] = useState<number>(5);
  const [coins, setCoins] = useState<number>(120);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [coinPopup, setCoinPopup] = useState<{ amount: number; id: number } | null>(null);
  const [tipIndex, setTipIndex] = useState<number>(0);

  const completedCount = habits.filter((h) => h.completed).length;
  const progressPercent =
    habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  const availableSuggestions = ALL_HABITS_CATALOG.filter(
    (catalogItem) => !habits.some((h) => h.id === catalogItem.id)
  );

  const handleToggleHabit = (id: number) => {
    const targetHabit = habits.find((h) => h.id === id);
    if (!targetHabit) return;

    const isNowCompleted = !targetHabit.completed;

    const updatedHabits = habits.map((habit) =>
      habit.id === id ? { ...habit, completed: isNowCompleted } : habit
    );
    setHabits(updatedHabits);

    if (isNowCompleted) {
      setCoins((prev) => prev + targetHabit.coins);
      setCoinPopup({ amount: targetHabit.coins, id: Date.now() });
      setTimeout(() => setCoinPopup(null), 1200);
    } else {
      setCoins((prev) => Math.max(0, prev - targetHabit.coins));
    }

    const allCompletedNow =
      updatedHabits.length > 0 && updatedHabits.every((h) => h.completed);
    const wereAllCompletedBefore =
      habits.length > 0 && habits.every((h) => h.completed);

    if (allCompletedNow && !wereAllCompletedBefore) {
      setStreak((prev) => prev + 1);
    } else if (!allCompletedNow && wereAllCompletedBefore) {
      setStreak((prev) => Math.max(0, prev - 1));
    }
  };

  const handleSelectSuggestedHabit = (suggested: Omit<Habit, 'completed'>) => {
    const newHabit: Habit = {
      ...suggested,
      completed: false,
    };
    setHabits([...habits, newHabit]);
  };

  const handleRemoveHabit = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const handleNextTip = () => {
    setTipIndex((prev) => (prev + 1) % HEALTH_TIPS.length);
  };

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        {/* HERO CARD CU ELEMENTE SUBTILE DE SĂNĂTATE */}
        <div className="hero-card">
          {/* Linie subtilă de puls / ECG în fundalul cardului */}
          <svg
            className="heartbeat-bg"
            viewBox="0 0 400 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 45 H110 L125 20 L140 68 L155 12 L170 55 L182 45 H400"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="hero-glow-circle" />

          <div className="hero-top">
            <div>
              <span className="app-pill">🌿 PasCuPas • Rutina Ta Zilnică</span>
              <h1 className="greeting">Salut, Lidia! 👋</h1>
              <p className="subtitle">Corpul tău îți mulțumește pentru mișcare</p>
            </div>

            <div className="stats-stack">
              <div className="glass-badge streak">
                <span>🔥 {streak} Zile</span>
              </div>
              <div className="glass-badge coins">
                <span>🪙 {coins}</span>
                {coinPopup && (
                  <span key={coinPopup.id} className="floating-coin">
                    +{coinPopup.amount}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* PROGRES CIRCULAR + STATUS SĂNĂTATE */}
          <div className="hero-progress">
            <div className="ring-wrapper">
              <svg className="progress-ring" width="84" height="84">
                <circle
                  className="ring-bg"
                  strokeWidth="7"
                  fill="transparent"
                  r={radius}
                  cx="42"
                  cy="42"
                />
                <circle
                  className="ring-fill"
                  strokeWidth="7"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  r={radius}
                  cx="42"
                  cy="42"
                />
              </svg>
              <span className="ring-text">{progressPercent}%</span>
            </div>

            <div className="hero-progress-info">
              <h3>Indice Activitate Zilnică</h3>
              <p>
                {habits.length === 0
                  ? 'Adaugă obiceiuri sănătoase pentru a începe ziua.'
                  : progressPercent === 100
                  ? 'Nivel optim atins! Ți-ai menținut seria activă 🎉'
                  : `${completedCount} din ${habits.length} obiceiuri bifate. Mai ai puțin până la obiectiv!`}
              </p>
            </div>
          </div>
        </div>

        {/* CARD SFAT DE SĂNĂTATE INTERACTIV */}
        <div className="health-tip-card" onClick={handleNextTip} title="Apasă pentru alt sfat">
          <div className="tip-icon">🩺</div>
          <div className="tip-content">
            <div className="tip-header">
              <span className="tip-label">Sfat de sănătate</span>
              <span className="tip-next">Alt sfat ↻</span>
            </div>
            <p className="tip-text">{HEALTH_TIPS[tipIndex]}</p>
          </div>
        </div>

        {/* SECȚIUNE OBICEIURI */}
        <section className="habits-section">
          <div className="habits-header">
            <div>
              <h2>Obiceiurile Tale</h2>
              <span className="habits-count">{habits.length} active</span>
            </div>
            <button className="add-btn" onClick={() => setIsModalOpen(true)}>
              <span>+</span> Adaugă
            </button>
          </div>

          {habits.length === 0 ? (
            <div className="empty-card">
              <span className="empty-icon">🌱</span>
              <p>Nu ai niciun obicei activ momentan.</p>
              <button className="empty-add-btn" onClick={() => setIsModalOpen(true)}>
                Alege obiceiuri
              </button>
            </div>
          ) : (
            <div className="habits-list">
              {habits.map((habit) => (
                <div
                  key={habit.id}
                  className={`habit-card ${habit.completed ? 'completed' : ''}`}
                  onClick={() => handleToggleHabit(habit.id)}
                >
                  <div className="habit-icon-box">{habit.icon}</div>

                  <div className="habit-details">
                    <span className="habit-category">{habit.category}</span>
                    <span className="habit-title">{habit.title}</span>
                    <span className="habit-benefit">{habit.benefit}</span>
                  </div>

                  <div className="habit-actions">
                    <span className="coin-pill">+{habit.coins} 🪙</span>

                    <div className={`custom-check ${habit.completed ? 'checked' : ''}`}>
                      {habit.completed && '✓'}
                    </div>

                    <button
                      className="delete-btn"
                      title="Elimină obiceiul"
                      onClick={(e) => handleRemoveHabit(habit.id, e)}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* MODAL SELECTARE OBICEIURI */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h3>Explorează Obiceiuri</h3>
                  <p className="modal-subtitle">Alege activități benefice pentru sănătatea ta</p>
                </div>
                <button
                  className="close-modal-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  ✕
                </button>
              </div>

              {availableSuggestions.length === 0 ? (
                <div className="empty-card">
                  <span className="empty-icon">🏆</span>
                  <p>Ai selectat deja toate obiceiurile disponibile!</p>
                </div>
              ) : (
                <div className="suggestions-list">
                  {availableSuggestions.map((item) => (
                    <div key={item.id} className="suggestion-card">
                      <div className="suggestion-left">
                        <span className="suggestion-icon">{item.icon}</span>
                        <div>
                          <span className="suggestion-title">{item.title}</span>
                          <span className="suggestion-benefit">{item.benefit}</span>
                          <div className="suggestion-meta">
                            <span className="suggestion-cat">{item.category}</span>
                            <span className="suggestion-coins">+{item.coins} 🪙</span>
                          </div>
                        </div>
                      </div>
                      <button
                        className="select-habit-btn"
                        onClick={() => handleSelectSuggestedHabit(item)}
                      >
                        + Adaugă
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                className="done-modal-btn"
                onClick={() => setIsModalOpen(false)}
              >
                Înapoi la Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;