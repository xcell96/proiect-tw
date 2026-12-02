import React, { useState } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Sparkles,
  Flame,
} from 'lucide-react';
import logoImg from '../assets/logo.png';

interface LoginProps {
  onLoginSuccess: (email: string) => void;
  onGoToRegister: () => void;
}

export function Login({ onLoginSuccess, onGoToRegister }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    // Simulare verificare în baza de date (până conectăm Django Auth)
    setTimeout(() => {
      const savedUserRaw = localStorage.getItem('pascupas_registered_user');
      const savedUser = savedUserRaw ? JSON.parse(savedUserRaw) : null;

      const isDemoAccount =
        email.trim().toLowerCase() === 'lidia@gmail.com' && password === '123456';
      const isSavedAccount =
        savedUser &&
        email.trim().toLowerCase() === savedUser.email.toLowerCase() &&
        password === savedUser.password;

      if (isDemoAccount || isSavedAccount) {
        onLoginSuccess(email.trim());
      } else {
        setError(
          'Nu am găsit niciun cont de utilizator cu acest email și această parolă. Verifică datele sau creează un cont nou.'
        );
      }
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="mobile-container">
      {/* ZONA HERO VIZUALĂ */}
      <div className="rich-hero-banner">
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
        <div className="hero-orb-2" />

        <div className="hero-content-z">
          <div className="logo-showcase">
            <img src={logoImg} alt="PasCuPas Logo" />
          </div>
          <h1 className="brand-wordmark">PasCuPas</h1>
          <span className="brand-sub-pill">🌿 Fiecare pas contează</span>
        </div>
      </div>

      {/* ZONA FORMULAR */}
      <div className="sheet-body">
        <h2 className="sheet-heading">INTRĂ ÎN CONTUL TĂU</h2>
        <p className="sheet-lead">
          Reluăm de unde ai rămas. Micile obiceiuri zilnice fac diferența pe termen lung.
        </p>

        <div className="wellness-highlights">
          <div className="highlight-chip">
            <div className="highlight-chip-icon">
              <Flame size={16} />
            </div>
            <div>
              <strong>Serii zilnice</strong>
              <span>Ritmul tău, fără stres</span>
            </div>
          </div>
          <div className="highlight-chip">
            <div className="highlight-chip-icon">
              <Sparkles size={16} />
            </div>
            <div>
              <strong>Obiceiuri reale</strong>
              <span>Pași simpli pentru tine</span>
            </div>
          </div>
        </div>

        {error && (
          <div className="form-error-banner">
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="styled-form">
          <div className="input-group">
            <label className="input-label">Adresă de Email</label>
            <div className="input-field-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="styled-input"
                placeholder="ex: lidia@gmail.com"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Parolă</label>
            <div className="input-field-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="styled-input"
                placeholder="Introdu parola ta"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary" disabled={isLoading}>
            <span>{isLoading ? 'SE VERIFICĂ CONTUL...' : 'INTRĂ ÎN CONTUL TĂU'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-switch">
          <span>Ești prima dată aici?</span>
          <button type="button" onClick={onGoToRegister} className="auth-switch-link">
            Creează cont gratuit
          </button>
        </div>
      </div>
    </div>
  );
}