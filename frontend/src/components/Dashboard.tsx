import { useEffect, useState } from 'react';
import { ArrowLeft, Compass, AlertTriangle } from 'lucide-react';
import logoImg from '../assets/logo.png';
import {
  ALL_HABITS_CATALOG,
  MOTIVATION_CATEGORIES,
  type CatalogHabit,
  type Habit,
  type MotivationId,
} from './types';

const API_BASE = 'http://127.0.0.1:8000/api';

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('pascupas_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const FALLBACK_TIPS = [
  'Statul pe scaun peste 6 ore încetinește circulația. Ridică-te 2–3 minute la fiecare oră pentru o scurtă întindere!',
  'Chiar și o deshidratare ușoară de 1–2% îți poate scădea concentrarea și nivelul de energie după-amiaza.',
  'O plimbare relaxată de 10–15 minute după masă ajută digestia și stabilizează nivelul de energie.',
  'Lumina naturală în primele 30 de minute după trezire îți reglează ritmul circadian și îți îmbunătățește somnul.',
];

interface DashboardProps {
  initialUserName: string;
  initialHabits: Habit[] | null;
  primaryMotivation: MotivationId;
  dailyTarget: number;
  onLogout: () => void;
}

export function Dashboard({
  initialUserName,
  initialHabits,
  primaryMotivation,
  dailyTarget,
  onLogout,
}: DashboardProps) {
  const [userName, setUserName] = useState<string>(initialUserName);
  const [habits, setHabits] = useState<Habit[]>(initialHabits ?? []);
  const [catalog, setCatalog] = useState<CatalogHabit[]>(ALL_HABITS_CATALOG);
  const [healthTips, setHealthTips] = useState<string[]>(FALLBACK_TIPS);
  const [streak, setStreak] = useState<number>(initialHabits ? 1 : 0);
  const [coins, setCoins] = useState<number>(initialHabits ? 50 : 0);
  const [motivation, setMotivation] = useState<MotivationId>(primaryMotivation);
  const [target, setTarget] = useState<number>(dailyTarget);
  const [loading, setLoading] = useState<boolean>(initialHabits === null);

  // Stări pentru modalul de adăugare pe categorii
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalStep, setModalStep] = useState<'primary' | 'categories' | 'otherCategory'>('primary');
  const [browsingCategory, setBrowsingCategory] = useState<MotivationId>(primaryMotivation);

  // Stare pentru confirmarea eliminării unui obicei (X)
  const [habitToRemove, setHabitToRemove] = useState<Habit | null>(null);

  const [coinPopup, setCoinPopup] = useState<{ amount: number; id: number } | null>(null);
  const [tipIndex, setTipIndex] = useState<number>(0);

  useEffect(() => {
    if (initialHabits !== null) {
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/dashboard/`, {
      headers: getAuthHeaders(),
    })
      .then((res) => {
        if (res.status === 401) {
          onLogout();
          throw new Error('Sesiune expirată');
        }
        if (!res.ok) throw new Error('Eroare la răspunsul serverului');
        return res.json();
      })
      .then((data) => {
        setUserName(data.profile.name || initialUserName);
        setStreak(data.profile.streak);
        setCoins(data.profile.coins);
        if (data.profile.primaryMotivation) {
          setMotivation(data.profile.primaryMotivation);
          setBrowsingCategory(data.profile.primaryMotivation);
        }
        if (data.profile.dailyTarget) {
          setTarget(data.profile.dailyTarget);
        }
        setHabits(data.habits);
        if (data.catalog?.length) setCatalog(data.catalog);
        if (data.health_tips?.length) setHealthTips(data.health_tips);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [initialHabits, initialUserName, onLogout]);

  const completedCount = habits.filter((h) => h.completed).length;
  const progressPercent =
    habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

  const openAddModal = () => {
    setBrowsingCategory(motivation);
    setModalStep('primary');
    setIsModalOpen(true);
  };

  const activeMotivationObj =
    MOTIVATION_CATEGORIES.find((c) => c.id === browsingCategory) ?? MOTIVATION_CATEGORIES[0];

  // Doar obiceiurile neadăugate încă din categoria activă
  const remainingInActiveCategory = catalog.filter(
    (item) =>
      item.motivationId === browsingCategory &&
      !habits.some((h) => h.title === item.title)
  );

  // Celelalte categorii față de cea aleasă la chestionar
  const otherCategories = MOTIVATION_CATEGORIES.filter(
    (cat) => cat.id !== motivation
  );

  const handleToggleHabit = async (id: number) => {
    const targetHabit = habits.find((h) => h.id === id);
    if (!targetHabit || targetHabit.completed) return;

    const optimisticHabits = habits.map((habit) =>
      habit.id === id ? { ...habit, completed: true } : habit
    );
    setHabits(optimisticHabits);
    setCoins((prev) => prev + targetHabit.coins);
    setCoinPopup({ amount: targetHabit.coins, id: Date.now() });
    setTimeout(() => setCoinPopup(null), 1200);

    if (optimisticHabits.every((h) => h.completed)) {
      setStreak((prev) => prev + 1);
    }

    try {
      const res = await fetch(`${API_BASE}/habits/${id}/toggle/`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
      });
      if (!res.ok) return;

      const data = await res.json();
      setHabits((prev) =>
        prev.map((habit) => (habit.id === id ? data.habit : habit))
      );
      setCoins(data.coins);
      setStreak(data.streak);
    } catch {
      // Fallback local
    }
  };

  const handleSelectSuggestedHabit = async (suggested: CatalogHabit) => {
    try {
      const res = await fetch(`${API_BASE}/habits/add/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ title: suggested.title }),
      });
      if (res.ok) {
        const createdHabit: Habit = await res.json();
        setHabits((prev) => [...prev, createdHabit]);
        return;
      }
    } catch {
      // Fallback local
    }

    setHabits((prev) => [...prev, { ...suggested, completed: false }]);
  };

  const handleConfirmRemoveHabit = async () => {
    if (!habitToRemove) return;
    const id = habitToRemove.id;
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
    setHabitToRemove(null);

    try {
      await fetch(`${API_BASE}/habits/${id}/remove/`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
    } catch {
      // Fallback local
    }
  };

  const handleNextTip = () => {
    if (healthTips.length === 0) return;
    setTipIndex((prev) => (prev + 1) % healthTips.length);
  };

  if (loading) {
    return (
      <div className="mobile-container dash-body">
        <p style={{ textAlign: 'center', padding: '2rem' }}>Se încarcă rutina ta...</p>
      </div>
    );
  }

  return (
    <div className="mobile-container dash-body">
      {/* HERO CARD */}
      <div className="hero-card">
        <svg
          className="heartbeat-bg"
          viewBox="0 0 400 80"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 45 H110 L125 20 L140 68 L155 12 L170 55 L182 45 H400"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="hero-glow-circle" />

        <div className="hero-top">
          <div>
            <div className="hero-brand-strip">
              <img src={logoImg} alt="PasCuPas" className="hero-mini-logo" />
              <span className="app-pill">PasCuPas • Rutina Ta</span>
              <button type="button" className="logout-mini-btn" onClick={onLogout}>
                Ieșire
              </button>
            </div>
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

        {/* PROGRES CIRCULAR */}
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
                : `${completedCount} din ${habits.length} obiceiuri bifate (țintă: ${target}/zi).`}
            </p>
          </div>
        </div>
      </div>

      {/* SFAT DE SĂNĂTATE */}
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

      {/* OBICEIURI */}
      <section className="habits-section">
        <div className="habits-header">
          <div>
            <h2>Obiceiurile Tale</h2>
            <span className="habits-count">{habits.length} active</span>
          </div>
          <button className="add-btn" onClick={openAddModal}>
            <span>+</span> Adaugă
          </button>
        </div>

        {habits.length === 0 ? (
          <div className="empty-card">
            <span className="empty-icon">🌱</span>
            <p>Nu ai niciun obicei activ momentan.</p>
            <button className="empty-add-btn" onClick={openAddModal}>
              Alege obiceiuri
            </button>
          </div>
        ) : (
          <div className="habits-list">
            {habits.map((habit) => (
              <div
                key={habit.id}
                className={`habit-card ${habit.completed ? 'completed' : ''}`}
                onClick={() => !habit.completed && handleToggleHabit(habit.id)}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      setHabitToRemove(habit);
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* MODAL CONFIRMARE ELIMINARE OBICEI (X) */}
      {habitToRemove && (
        <div className="modal-overlay" onClick={() => setHabitToRemove(null)}>
          <div className="modal-content confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-icon-circle">
              <AlertTriangle size={26} />
            </div>
            <h3>Sigur vrei să faci asta?</h3>
            <p className="confirm-habit-name">„{habitToRemove.title}”</p>
            <p className="confirm-sub">
              Obiceiul va fi eliminat din lista ta zilnică. Îl poți readăuga oricând din butonul{' '}
              <strong>+ Adaugă</strong>.
            </p>
            <div className="confirm-actions">
              <button
                type="button"
                className="confirm-cancel-btn"
                onClick={() => setHabitToRemove(null)}
              >
                Nu, păstrează-l
              </button>
              <button
                type="button"
                className="confirm-delete-btn"
                onClick={handleConfirmRemoveHabit}
              >
                Da, elimină
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL ADĂUGARE OBICEIURI PE CATEGORII */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                {modalStep === 'categories' ? (
                  <>
                    <h3>Alte categorii de obiceiuri</h3>
                    <p className="modal-subtitle">
                      Alege o altă direcție din chestionar pentru a vedea obiceiurile ei
                    </p>
                  </>
                ) : (
                  <>
                    <h3>
                      {activeMotivationObj.emoji} {activeMotivationObj.label}
                    </h3>
                    <p className="modal-subtitle">
                      {modalStep === 'primary'
                        ? 'Obiceiuri rămase din categoria ta principală'
                        : 'Obiceiuri disponibile din această categorie'}
                    </p>
                  </>
                )}
              </div>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                ✕
              </button>
            </div>

            {(modalStep === 'primary' || modalStep === 'otherCategory') && (
              <>
                {modalStep === 'otherCategory' && (
                  <button
                    type="button"
                    className="modal-back-link"
                    onClick={() => setModalStep('categories')}
                  >
                    <ArrowLeft size={14} /> Înapoi la celelalte categorii
                  </button>
                )}

                {remainingInActiveCategory.length === 0 ? (
                  <div className="empty-card" style={{ marginBottom: '14px' }}>
                    <span className="empty-icon">🏆</span>
                    <p>Ai adăugat deja toate obiceiurile din această categorie!</p>
                  </div>
                ) : (
                  <div className="suggestions-list">
                    {remainingInActiveCategory.map((item) => (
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

                {modalStep === 'primary' && (
                  <button
                    type="button"
                    className="explore-other-cats-btn"
                    onClick={() => setModalStep('categories')}
                  >
                    <Compass size={16} />
                    <span>Vrei și alte tipuri de obiceiuri?</span>
                  </button>
                )}
              </>
            )}

            {modalStep === 'categories' && (
              <>
                <button
                  type="button"
                  className="modal-back-link"
                  onClick={() => {
                    setBrowsingCategory(motivation);
                    setModalStep('primary');
                  }}
                >
                  <ArrowLeft size={14} /> Înapoi la categoria mea principală
                </button>

                <div className="other-categories-list">
                  {otherCategories.map((cat) => {
                    const remainingCount = catalog.filter(
                      (item) =>
                        item.motivationId === cat.id &&
                        !habits.some((h) => h.title === item.title)
                    ).length;

                    return (
                      <div
                        key={cat.id}
                        className="other-category-card"
                        onClick={() => {
                          setBrowsingCategory(cat.id);
                          setModalStep('otherCategory');
                        }}
                      >
                        <span className="other-cat-emoji">{cat.emoji}</span>
                        <div className="other-cat-info">
                          <strong>{cat.title}</strong>
                          <span>{remainingCount} obiceiuri disponibile</span>
                        </div>
                        <span className="other-cat-arrow">→</span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            <button className="done-modal-btn" onClick={() => setIsModalOpen(false)}>
              Înapoi la Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}