import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import logo from '../assets/images/logo-petcare.png';
import iconUser from '../assets/icons/user.svg';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import './pages.css';

type Errors = { username?: string; password?: string; form?: string };

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={from} replace />;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (!username.trim()) next.username = 'Introduce tu usuario.';
    if (!password) next.password = 'Introduce tu contraseña.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await login(username, password);
      navigate(from, { replace: true });
    } catch (error) {
      setErrors({ form: error instanceof Error ? error.message : 'No pudimos iniciar sesión.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="screen auth-screen">
      <img className="auth-logo" src={logo} alt="PetCare — Gestión de servicios para mascotas" />

      <section className="auth-card" aria-labelledby="login-title">
        <div className="auth-heading">
          <div className="auth-heading__icon">
            <img src={iconUser} alt="" width={32} height={32} />
          </div>
          <h1 id="login-title" className="t-h2">
            Iniciar sesión
          </h1>
          <p className="t-body auth-heading__subtitle">
            Todo el cuidado de tu mascota,
            <br />
            en un mismo lugar.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form__fields">
            <Field
              label="Usuario"
              name="username"
              placeholder="Introduce tu usuario"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={errors.username}
            />
            <Field
              label="Contraseña"
              name="password"
              type="password"
              placeholder="Introduce tu contraseña"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
          </div>

          {errors.form && (
            <p className="form-error" role="alert">
              {errors.form}
            </p>
          )}

          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Ingresando…' : 'Iniciar sesión'}
          </Button>
        </form>

        <div className="auth-account-nav">
          <p className="t-label">¿Aún no tienes una cuenta?</p>
          <Link className="auth-link" to="/registro">
            Crear una cuenta
          </Link>
        </div>
      </section>
    </main>
  );
}
