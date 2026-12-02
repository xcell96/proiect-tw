import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import logoImg from '../assets/logo.png';

interface RegisterProps {
  onRegisterSuccess: (data: { firstName: string; lastName: string; email: string }) => void;
  onGoToLogin: () => void;
}

export function Register({ onRegisterSuccess, onGoToLogin }: RegisterProps) {
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Alege o parolă de cel puțin 6 caractere ca să îți protejezi contul.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Cele două parole nu coincid. Verifică-le încă o dată.');
      return;
    }

    // Salvăm local contul creat ca să te poți loga cu el ulterior până avem DB-ul Django conectat
    localStorage.setItem(
      'pascupas_registered_user',
      JSON.stringify({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
      })
    );

    onRegisterSuccess({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
    });
  };

  return (
    <div className="mobile-container">
      {/* ZONA HERO */}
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
            <button type="button" onClick={onGoToLogin} className="hero-back-btn">
              <ArrowLeft size={15} />
              <span>Înapoi la Login</span>
            </button>
            <span className="hero-step-badge">PasCuPas</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              className="logo-showcase"
              style={{ width: '68px', height: '68px', margin: 0, borderRadius: '20px', padding: '7px' }}
            >
              <img src={logoImg} alt="PasCuPas" style={{ borderRadius: '14px' }} />
            </div>
            <div>
              <h1 className="brand-wordmark" style={{ fontSize: '21px' }}>
                Începe-ți rutina
              </h1>
              <p style={{ fontSize: '12.5px', color: '#d1fae5', marginTop: '2px' }}>
                Îți ia mai puțin de un minut să configurezi totul.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ZONA FORMULAR */}
      <div className="sheet-body">
        <h2 className="sheet-heading">CREEAZĂ CONTUL TĂU</h2>
        <p className="sheet-lead">
          După înregistrare urmează un scurt chestionar de 3 întrebări ca să îți alegem obiceiurile.
        </p>

        {error && (
          <div className="form-error-banner">
            <AlertCircle size={18} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="styled-form">
          <div className="two-cols-row">
            <div className="input-group">
              <label className="input-label">Nume</label>
              <div className="input-field-wrapper">
                <User className="input-icon" size={17} />
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="styled-input"
                  placeholder="Popescu"
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label">Prenume</label>
              <div className="input-field-wrapper">
                <User className="input-icon" size={17} />
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="styled-input"
                  placeholder="Lidia"
                  required
                />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Adresă de Email</label>
            <div className="input-field-wrapper">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="styled-input"
                placeholder="lidia@gmail.com"
                required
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
                placeholder="Minim 6 caractere"
                required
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

          <div className="input-group">
            <label className="input-label">Confirmă Parola</label>
            <div className="input-field-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="styled-input"
                placeholder="Repetă parola"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary">
            <span>CONTINUĂ LA CHESTIONAR</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="auth-switch">
          <span>Ai deja un cont?</span>
          <button type="button" onClick={onGoToLogin} className="auth-switch-link">
            Intră în cont
          </button>
        </div>
      </div>
    </div>
  );
}