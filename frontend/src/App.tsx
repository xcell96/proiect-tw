import { useState } from 'react';
import './App.css';
import { Login } from './components/login';
import { Register } from './components/register';
import { OnboardingQuiz } from './components/onboardingQuiz';
import { Dashboard } from './components/dashboard';
import type { Habit, MotivationId } from './components/types';

type ScreenView = 'login' | 'register' | 'quiz' | 'dashboard';

export function App() {
  const [screen, setScreen] = useState<ScreenView>('login');
  const [userName, setUserName] = useState<string>('Lidia');
  const [quizHabits, setQuizHabits] = useState<Habit[] | null>(null);
  const [selectedMotivation, setSelectedMotivation] = useState<MotivationId>('energy');
  const [dailyTarget, setDailyTarget] = useState<number>(3);

  const handleLoginSuccess = (email: string) => {
    const rawName = email.split('@')[0];
    const formatted = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    setUserName(formatted || 'Lidia');
    setQuizHabits(null);
    setScreen('dashboard');
  };

  const handleRegisterSuccess = (data: {
    firstName: string;
    lastName: string;
    email: string;
  }) => {
    setUserName(data.firstName);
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
          onLogout={() => setScreen('login')}
        />
      )}
    </div>
  );
}

export default App;