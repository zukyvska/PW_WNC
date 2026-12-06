import { useState } from 'react';
import type { FormEvent } from 'react';
import Logo from '../../components/Logo';
import { DEMO_ACCOUNT, USE_MOCK } from '../../api/auth';
import { useAuth } from './AuthContext';

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-moss-500 focus:ring-2 focus:ring-moss-100';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      // po sukcesie App przełączy widok na aplikację, więc nic więcej nie robimy
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nie udało się zalogować.');
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream-50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Logo />
        </div>

        <div className="mt-8 rounded-2xl border border-cream-200 bg-white p-6 sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">Zaloguj się</h1>
          <p className="mt-1 text-sm text-muted">
            Wejdź do swojej przestrzeni i zarezerwuj biurko.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium">
                E-mail
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium">
                Hasło
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-brick-100 px-4 py-3 text-sm text-brick-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-clay-500 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay-600"
            >
              {submitting ? 'Logowanie…' : 'Zaloguj się'}
            </button>
          </form>
        </div>

        {USE_MOCK && (
          <p className="mt-4 rounded-xl bg-cream-100 px-4 py-3 text-center text-xs text-muted">
            Tryb demonstracyjny (dane testowe). Konto: <strong>{DEMO_ACCOUNT.email}</strong> / hasło:{' '}
            <strong>{DEMO_ACCOUNT.password}</strong>
          </p>
        )}
      </div>
    </main>
  );
}