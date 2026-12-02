'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, LogIn } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { useAuth, type AuthUser } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';

interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const data = await apiFetch<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      signIn(data.accessToken, data.user);
      router.push(data.user.role === 'CITIZEN' ? '/inicio' : '/vicentino');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível entrar.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface rounded-[20px] border border-border p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/perfil-acesso"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Voltar
          </Link>
          <BrandLogo />
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-foreground">
            Bom ter você aqui.
          </h1>
          <p className="text-sm text-muted">
            Entre com seu e-mail e senha para acessar sua conta.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-sm font-bold text-foreground">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com"
              className="w-full h-12 px-4 rounded-[14px] border border-border bg-background/50 text-foreground placeholder:text-muted/70 focus:outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="block text-sm font-bold text-foreground">
              Senha
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Sua senha"
              className="w-full h-12 px-4 rounded-[14px] border border-border bg-background/50 text-foreground placeholder:text-muted/70 focus:outline-none focus:border-brand"
            />
          </div>

          {error && (
            <div className="rounded-[14px] bg-red-50 border border-red-200 p-3 text-sm font-semibold text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-brand hover:bg-brand-hover disabled:opacity-60 text-white font-extrabold text-[15px] transition-colors cursor-pointer"
          >
            <LogIn className="size-5" />
            {isSubmitting ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Ainda não tem conta?{' '}
          <Link href="/cadastro" className="font-extrabold text-brand hover:underline">
            Criar conta
          </Link>
        </p>
      </div>
    </div>
  );
}