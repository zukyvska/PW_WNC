import { useAuth } from './features/auth/AuthContext';
import LoginPage from './features/auth/LoginPage';
import Workspace from './Workspace';

/** Bramka: bez zalogowania widać tylko ekran logowania. */
export default function App() {
  const { user, status } = useAuth();

  if (status === 'loading') {
    return (
      <div
        role="status"
        className="flex min-h-screen items-center justify-center bg-cream-50 text-sm text-muted"
      >
        Ładowanie…
      </div>
    );
  }

  if (!user) return <LoginPage />;

  return <Workspace user={user} />;
}