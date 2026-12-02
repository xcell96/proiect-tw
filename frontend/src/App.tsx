import { useState } from 'react';
import './App.css';
import { Login, type UserProfileResponse } from './components/login';
import { Register } from './components/register';
import { OnboardingQuiz } from './components/onboardingQuiz';
import { Dashboard } from './components/dashboard';
import type { Habit, MotivationId } from './components/types';

type ScreenView = 'login' | 'register' | 'quiz' | 'dashboard';

export function App() {
  const [screen, setScreen] = useState<ScreenView>(() =>
    localStorage.getItem('pascupas_token') ? 'dashboard' : 'login'
  );
  const [userName, setUserName] = useState<string>('Lidia');
  const [quizHabits, setQuizHabits] = useState<Habit[] | null>(null);
  const [selectedMotivation, setSelectedMotivation] = useState<MotivationId>('energy');
  const [dailyTarget, setDailyTarget] = useState<number>(3);

  const handleLoginSuccess = (profile: UserProfileResponse) => {
    setUserName(profile.name);
    setSelectedMotivation(profile.primaryMotivation);
    setDailyTarget(profile.dailyTarget);
    setQuizHabits(null);
    setScreen('dashboard');
  };

  const handleRegisterSuccess = (profile: UserProfileResponse) => {
    setUserName(profile.name);
    setScreen('quiz');
  };

  const handleCompleteQuiz = (result: {
    selectedMotivation: MotivationId;
    selectedHabits: Habit[];
    dailyTarget: number;
    remindersEnabled: boolean;
  }) => {
    setSelectedMotivation(result.selectedMotivation);
    setQuizHabits(result.selectedHabits);
    setDailyTarget(result.dailyTarget);
    setScreen('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('pascupas_token');
    setQuizHabits(null);
    setScreen('login');
  };

  return (
    <div className="app-wrapper">
      {screen === 'login' && (
        <Login
          onLoginSuccess={handleLoginSuccess}
          onGoToRegister={() => setScreen('register')}
        />
      )}

      {screen === 'register' && (
        <Register
          onRegisterSuccess={handleRegisterSuccess}
          onGoToLogin={() => setScreen('login')}
        />
      )}

      {screen === 'quiz' && (
        <OnboardingQuiz
          onBackToRegister={() => setScreen('register')}
          onCompleteQuiz={handleCompleteQuiz}
        />
      )}

      {screen === 'dashboard' && (
        <Dashboard
          initialUserName={userName}
          initialHabits={quizHabits}
          primaryMotivation={selectedMotivation}
          dailyTarget={dailyTarget}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;