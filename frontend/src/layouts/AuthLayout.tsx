import { useEffect } from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, SunMedium, MoonStar } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * AuthLayout
 * - Redirects authenticated users to the appropriate dashboard.
 * - Displays public auth pages (login, register, etc.) strictly centered.
 */
export default function AuthLayout({ children }: { children?: React.ReactNode }) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  // ───────────────────────────────────────────────────────────
  // Redirect if already authenticated
  // ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      if (user?.role === 'CANDIDAT') {
        navigate('/dashboard/candidate', { replace: true });
      } else if (user?.role === 'RECRUTEUR') {
        navigate('/dashboard/recruiter', { replace: true });
      } else if (user?.role === 'ADMIN') {
        navigate('/admin/dashboard', { replace: true });
      }
    }
  }, [isAuthenticated, isLoading, navigate, user]);

  // Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { when: 'beforeChildren', staggerChildren: 0.1 },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  } as const;

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" asChild>
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </Link>
        </Button>

        <Button
          style={{ marginRight: '15px' }}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          {theme === 'dark' ? (
            <SunMedium className="h-5 w-5" />
          ) : (
            <MoonStar className="h-5 w-5" />
          )}
        </Button>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <Outlet />
      </main>
    </div>
  );
}