import { useId, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import logo from '../assets/images/logo-petcare.png';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import './pages.css';

const MIN_PASSWORD_LENGTH = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormValues = {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};
type Errors = Partial<Record<keyof FormValues, string>> & { form?: string };

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Escribe tu nombre completo.';
  if (!values.username.trim()) errors.username = 'Elige un nombre de usuario.';
  if (!values.email.trim()) errors.email = 'Escribe tu correo electrónico.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Escribe un correo válido.';
  if (!values.password) errors.password = 'Crea una contraseña.';
  else if (values.password.length < MIN_PASSWORD_LENGTH)
    errors.password = `La contraseña debe tener al menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  if (!values.confirmPassword) errors.confirmPassword = 'Repite tu contraseña.';
  else if (values.confirmPassword !== values.password) errors.confirmPassword = 'Las contraseñas no coinciden.';
  return errors;
}

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const passwordHelpId = useId();
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const bind = (key: keyof FormValues) => ({
    name: key,
    value: values[key],
    error: errors[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
      setValues((v) => ({ ...v, [key]: event.target.value })),
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        fullName: values.fullName,
        username: values.username,
        email: values.email,
        password: values.password,
      });
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setErrors({ form: error instanceof Error ? error.message : 'No pudimos crear tu cuenta.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="screen auth-screen auth-screen--register">
      <img
        className="auth-logo auth-logo--register"
        src={logo}
        alt="PetCare — Gestión de servicios para mascotas"
      />

      <section className="auth-card auth-card--register" aria-labelledby="register-title">
        <div className="auth-heading auth-heading--compact">
          <h1 id="register-title" className="t-h2">
            Crear una cuenta
          </h1>
          <p className="t-caption auth-heading__subtitle">
            Únete a PetCare y encuentra
            <br />
            el cuidado que necesita tu amigo peludo.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="auth-form__fields">
            <Field label="Nombre completo" placeholder="Tu nombre y apellidos" autoComplete="name" {...bind('fullName')} />
            <Field label="Usuario" placeholder="Elige un nombre de usuario" autoComplete="username" {...bind('username')} />
            <Field
              label="Correo electrónico"
              type="email"
              placeholder="nombre@ejemplo.com"
              autoComplete="email"
              {...bind('email')}
            />
            <div className="auth-form__password-row">
              <div className="auth-form__password-field">
                <Field
                  label="Contraseña"
                  type="password"
                  placeholder="Crea una contraseña"
                  autoComplete="new-password"
                  aria-describedby={passwordHelpId}
                  {...bind('password')}
                />
              </div>
              <div className="auth-form__confirm-field">
                <Field
                  label="Confirmar contraseña"
                  type="password"
                  placeholder="Repite tu contraseña"
                  autoComplete="new-password"
                  {...bind('confirmPassword')}
                />
              </div>
              <p id={passwordHelpId} className="pc-field__help auth-form__password-help">
                {`Contraseña: utiliza al menos ${MIN_PASSWORD_LENGTH} caracteres.`}
              </p>
            </div>
          </div>

          {errors.form && (
            <p className="form-error" role="alert">
              {errors.form}
            </p>
          )}

          <Button type="submit" fullWidth disabled={submitting}>
            {submitting ? 'Creando cuenta…' : 'Crear cuenta'}
          </Button>
        </form>

        <div className="auth-account-nav">
          <p className="t-label">¿Ya tienes una cuenta?</p>
          <Link className="auth-link" to="/login">
            Iniciar sesión
          </Link>
        </div>
      </section>
    </main>
  );
}
