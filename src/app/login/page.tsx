import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-cream px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <Link
            href="/"
            className="font-display text-h2 font-bold tracking-wider text-navy-deep hover:opacity-90"
          >
            KYNDER
          </Link>
          <p className="mt-2 text-lead text-ink-70">
            Sign in to access your portal
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-ink-10 bg-cream-card p-8 shadow-2">
          <LoginForm />
          {/* Demo build only — there is no real backend. These credentials are
              shown so the client can explore the admin. */}
          <div className="mt-6 rounded-lg border border-dashed border-ink-20 bg-cream p-4 text-small text-ink-70">
            <p className="font-semibold text-navy-deep">Demo login</p>
            <p className="mt-1">
              Email: <span className="font-mono">admin@kynder.com</span>
            </p>
            <p>
              Password: <span className="font-mono">kynder2025</span>
            </p>
          </div>
        </div>

        <div className="mt-6 text-center text-small">
          <Link href="/" className="text-navy-deep hover:underline">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
