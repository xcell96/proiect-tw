import { useEffect, useState } from 'react';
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

type CatalogHabit = Omit<Habit, 'completed'>;

const API_BASE = 'http://127.0.0.1:8000/api';

export function App() {
  const [userName, setUserName] = useState<string>('Lidia');
  const [habits, setHabits] = useState<Habit[]>([]);
  const [catalog, setCatalog] = useState<CatalogHabit[]>([]);
  const [healthTips, setHealthTips] = useState<string[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [coins, setCoins] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [coinPopup, setCoinPopup] = useState<{ amount: number; id: number } | null>(null);
  const [tipIndex, setTipIndex] = useState<number>(0);

  useEffect(() => {
    fetch(`${API_BASE}/dashboard/`) .then((res) => { if (!res.ok) throw new Error('Eroare la răspunsul serverului'); return res.json(); }) .then((data) => { setUserName(data.profile.name); setStreak(data.profile.streak); setCoins(data.profile.coins); setHabits(data.habits); setCatalog(data.catalog); setHealthTips(data.health_tips); setLoading(false); }) .catch((err) => { console.error('Eroare la încărcarea datelor din backend:', err); setLoading(false); }); }, []);  const completedCount = habits.filter((h) => h.completed).length; const progressPercent = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;  const radius = 34; const circumference = 2 * Math.PI * radius; const strokeDashoffset = circumference - (progressPercent / 100) * circumference;  const availableSuggestions = catalog.filter( (catalogItem) => !habits.some((h) => h.title === catalogItem.title) );  const handleToggleHabit = async (id: number) => { try { const res = await fetch(`${API_BASE}/habits/${id}/toggle/`, { method: 'PATCH', }); if (!res.ok) return;  const data = await res.json(); setHabits((prev) => prev.map((habit) => (habit.id === id ? data.habit : habit)) ); setCoins(data.coins); setStreak(data.streak);  if (data.habit.completed) { setCoinPopup({ amount: data.habit.coins, id: Date.now() }); setTimeout(() => setCoinPopup(null), 1200); } } catch (err) { console.error('Eroare la actualizarea obiceiului:', err); } };  const handleSelectSuggestedHabit = async (suggested: CatalogHabit) => { try { const res = await fetch(`${API_BASE}/habits/add/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: suggested.title }),
      });
      if (!res.ok) return;

      const createdHabit: Habit = await res.json();
      setHabits((prev) => [...prev, createdHabit]);
    } catch (err) {
      console.error('Eroare la adăugarea obiceiului:', err);
    }
  };

  const handleRemoveHabit = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await fetch(`${API_BASE}/habits/${id}/remove/`, {
        method: 'DELETE',
      });
      if (!res.ok) return;

      setHabits((prev) => prev.filter((habit) => habit.id !== id));
    } catch (err) {
      console.error('Eroare la ștergerea obiceiului:', err);
    }
  };

  const handleNextTip = () => {
    if (healthTips.length === 0) return;
    setTipIndex((prev) => (prev + 1) % healthTips.length);
  };

  if (loading) {
    return (
      <div className="app-wrapper">
        <div className="mobile-container">
          <p style={{ textAlign: 'center', padding: '2rem' }}>Se încarcă rutina ta...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        {/* HERO CARD CU ELEMENTE SUBTILE DE SĂNĂTATE */}
        <div className="hero-card">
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
              <h1 className="greeting">Salut, {userName}! 👋</h1>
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
                  : `${completedCount} din${habits.length} obiceiuri bifate. Mai ai puțin până la obiectiv!`}
              </p>
            </div>
          </div>
        </div>

        {/* CARD SFAT DE SĂNĂTATE INTERACTIV */}
        {healthTips.length > 0 && (
          <div className="health-tip-card" onClick={handleNextTip} title="Apasă pentru alt sfat">
            <div className="tip-icon">🩺</div>
            <div className="tip-content">
              <div className="tip-header">
                <span className="tip-label">Sfat de sănătate</span>
                <span className="tip-next">Alt sfat ↻</span>
              </div>
              <p className="tip-text">{healthTips[tipIndex]}</p>
            </div>
          </div>
        )}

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
                  className={`habit-card ${habit.completed ? 'completed' : ''}`} onClick={() => handleToggleHabit(habit.id)} > <div className="habit-icon-box">{habit.icon}</div>  <div className="habit-details"> <span className="habit-category">{habit.category}</span> <span className="habit-title">{habit.title}</span> <span className="habit-benefit">{habit.benefit}</span> </div>  <div className="habit-actions"> <span className="coin-pill">+{habit.coins} 🪙</span>  <div className={`custom-check ${habit.completed ? 'checked' : ''}`}>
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