import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Zap,
  Heart,
  Smile,
  Brain,
  Moon,
  AlertCircle,
} from 'lucide-react';
import {
  ALL_HABITS_CATALOG,
  MOTIVATION_CATEGORIES,
  type Habit,
  type MotivationId,
} from './types';

const API_BASE = 'http://127.0.0.1:8000/api';

interface OnboardingQuizProps {
  onCompleteQuiz: (result: {
    selectedMotivation: MotivationId;
    selectedHabits: Habit[];
    dailyTarget: number;
    remindersEnabled: boolean;
  }) => void;
  onBackToRegister: () => void;
}

const MOTIVATION_ICONS: Record<MotivationId, typeof Zap> = {
  energy: Zap,
  health: Heart,
  sleep: Moon,
  focus: Brain,
  mood: Smile,
};

const DAILY_RHYTHMS = [
  {
    count: 2,
    title: '2 obiceiuri pe zi — Început lejer',
    sub: 'Ideal dacă ai un program încărcat și vrei ceva ușor de ținut.',
  },
  {
    count: 3,
    title: '3 obiceiuri pe zi — Ritm echilibrat',
    sub: 'Dimineața, la prânz și seara — suficient cât să simți diferența.',
  },
  {
    count: 5,
    title: '5 obiceiuri pe zi — Schimbare completă',
    sub: 'Pentru zilele în care vrei să îți reorganizezi toată rutina.',
  },
];

export function OnboardingQuiz({ onCompleteQuiz, onBackToRegister }: OnboardingQuizProps) {
  const [step, setStep] = useState<number>(1);
  const [selectedGoal, setSelectedGoal] = useState<MotivationId>('energy');
  const [dailyTarget, setDailyTarget] = useState<number>(3);
  const [selectedHabitIds, setSelectedHabitIds] = useState<number[]>(() =>
    ALL_HABITS_CATALOG.filter((h) => h.motivationId === 'energy')
      .slice(0, 3)
      .map((h) => h.id)
  );
  const [remindersEnabled, setRemindersEnabled] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const totalSteps = 3;
  const progressPercent = Math.round((step / totalSteps) * 100);

  const activeCategory =
    MOTIVATION_CATEGORIES.find((c) => c.id === selectedGoal) ?? MOTIVATION_CATEGORIES[0];

  const currentCategoryHabits = ALL_HABITS_CATALOG.filter(
    (habit) => habit.motivationId === selectedGoal
  );

  const handleSelectMotivation = (goalId: MotivationId) => {
    setError(null);
    setSelectedGoal(goalId);
    const matchingHabits = ALL_HABITS_CATALOG.filter(
      (habit) => habit.motivationId === goalId
    );
    setSelectedHabitIds(matchingHabits.slice(0, dailyTarget).map((h) => h.id));
  };

  const handleSelectDailyTarget = (count: number) => {
    setError(null);
    setDailyTarget(count);
    setSelectedHabitIds(currentCategoryHabits.slice(0, count).map((h) => h.id));
  };

  const toggleHabit = (id: number) => {
    setError(null);
    setSelectedHabitIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNext = async () => {
    setError(null);

    if (step < totalSteps) {
      setStep((prev) => prev + 1);
      return;
    }

    if (selectedHabitIds.length !== dailyTarget) {
      setError(
        `Poți avea selectate doar ${dailyTarget} obiceiuri conform ritmului ales (momentan ai ${selectedHabitIds.length} bifate).`
      );
      return;
    }

    const chosenHabits: Habit[] = currentCategoryHabits
      .filter((item) => selectedHabitIds.includes(item.id))
      .map((item) => ({
        ...item,
        completed: false,
      }));

    try {
      const token = localStorage.getItem('pascupas_token');
      const res = await fetch(`${API_BASE}/auth/onboarding/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          selectedMotivation: selectedGoal,
          selectedTitles: chosenHabits.map((h) => h.title),
          dailyTarget,
          remindersEnabled,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        onCompleteQuiz({
          selectedMotivation: selectedGoal,
          selectedHabits: data.habits,
          dailyTarget,
          remindersEnabled,
        });
        return;
      }
    } catch (err) {
      console.error('Eroare la salvarea chestionarului:', err);
    }

    onCompleteQuiz({
      selectedMotivation: selectedGoal,
      selectedHabits: chosenHabits,
      dailyTarget,
      remindersEnabled,
    });
  };

  const handleBack = () => {
    setError(null);
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      onBackToRegister();
    }
  };

  return (
    <div className="mobile-container">
      <div className="rich-hero-banner compact">
        <svg className="hero-wave-svg" viewBox="0 0 400 80" fill="none" preserveAspectRatio="none">
          <path
            d="M0 45 H110 L125 20 L140 68 L155 12 L170 55 L182 45 H400"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="hero-orb-1" />

        <div className="hero-content-z">
          <div className="hero-nav-row">
            <button type="button" onClick={handleBack} className="hero-back-btn">
              <ArrowLeft size={15} />
              <span>Înapoi</span>
            </button>
            <span className="hero-step-badge">
              Pasul {step} din {totalSteps} • {progressPercent}%
            </span>
          </div>

          <h1 className="brand-wordmark" style={{ fontSize: '20px' }}>
            {step === 1 && 'Hai să ne cunoaștem puțin'}
            {step === 2 && 'Stabilește-ți ritmul zilnic'}
            {step === 3 && `Obiceiuri: ${activeCategory.label}`}
          </h1>

          <div className="quiz-bar-track">
            <div className="quiz-bar-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      <div className="sheet-body">
        {step === 1 && (
          <>
            <h2 className="sheet-heading">CE TE MOTIVEAZĂ CEL MAI MULT ACUM?</h2>
            <p className="sheet-lead">
              Alege varianta care ți se potrivește cel mai bine în perioada asta.
            </p>

            <div className="quiz-cards-stack">
              {MOTIVATION_CATEGORIES.map((item) => {
                const Icon = MOTIVATION_ICONS[item.id];
                const isSelected = selectedGoal === item.id;
                return (
                  <div
                    key={item.id}
                    className={`quiz-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectMotivation(item.id)}
                  >
                    <div className="quiz-card-icon">
                      <Icon size={20} />
                    </div>
                    <div className="quiz-card-body">
                      <span className="quiz-card-title">{item.title}</span>
                      <span className="quiz-card-sub">{item.sub}</span>
                    </div>
                    <div className="quiz-check-ring">
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="sheet-heading">CÂT DE MULT VREI SĂ ÎȚI PROGRAMEZI ZILNIC?</h2>
            <p className="sheet-lead">
              Mai bine 2 lucruri făcute zi de zi decât 7 abandonate după două zile.
            </p>

            <div className="quiz-cards-stack">
              {DAILY_RHYTHMS.map((rhythm) => {
                const isSelected = dailyTarget === rhythm.count;
                return (
                  <div
                    key={rhythm.count}
                    className={`quiz-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectDailyTarget(rhythm.count)}
                  >
                    <div className="quiz-card-icon" style={{ fontWeight: 800, fontSize: '18px' }}>
                      {rhythm.count}x
                    </div>
                    <div className="quiz-card-body">
                      <span className="quiz-card-title">{rhythm.title}</span>
                      <span className="quiz-card-sub">{rhythm.sub}</span>
                    </div>
                    <div className="quiz-check-ring">
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="reminder-banner-card"
              onClick={() => setRemindersEnabled(!remindersEnabled)}
            >
              <div>
                <strong style={{ display: 'block', fontSize: '13.5px', color: '#064e3b' }}>
                  Memento-uri prietenoase
                </strong>
                <span style={{ fontSize: '12px', color: '#475569' }}>
                  O notificare discretă pe zi ca să nu uiți de rutina ta
                </span>
              </div>
              <div className={`toggle-pill ${remindersEnabled ? 'on' : ''}`}>
                <div className="toggle-ball" />
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="sheet-heading">
              {activeCategory.emoji} {activeCategory.label.toUpperCase()}
            </h2>
            <p className="sheet-lead">
              Selectează <strong>{dailyTarget}</strong> obiceiuri, ulterior în dashboard vei putea modifica lista.
            </p>

            <div key={selectedGoal} className="quiz-scroll-area">
              {currentCategoryHabits.map((habit) => {
                const isSelected = selectedHabitIds.includes(habit.id);
                return (
                  <div
                    key={habit.id}
                    className={`quiz-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleHabit(habit.id)}
                  >
                    <div className="quiz-card-icon">{habit.icon}</div>
                    <div className="quiz-card-body">
                      <span className="quiz-card-title">{habit.title}</span>
                      <span className="quiz-card-sub">{habit.benefit}</span>
                    </div>
                    <div className="quiz-check-ring">
                      {isSelected && <Check size={14} strokeWidth={3} />}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {error && (
          <div className="form-error-banner" style={{ marginTop: '12px' }}>
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <button
          type="button"
          className="btn-primary"
          onClick={handleNext}
        >
          <span>{step === totalSteps ? 'INTRĂ ÎN RUTINA MEA' : 'CONTINUĂ'}</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}