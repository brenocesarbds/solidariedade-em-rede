'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';
import { useAuth, type AuthUser } from '@/contexts/auth-context';
import { apiFetch } from '@/lib/api';

interface RegisterResponse {
  accessToken: string;
  user: AuthUser;
}

function CadastroForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();

  const initialProfile = searchParams.get('perfil') === 'vicentino' ? 'vicentino' : 'cidadao';

  const [profile, setProfile] = useState<'cidadao' | 'vicentino'>(initialProfile);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const endpoint =
        profile === 'cidadao' ? '/auth/register/citizen' : '/auth/register/vicentino';

      const body =
        profile === 'cidadao'
          ? { name, email, phone, password }
          : { name, email, phone, password, accessCode };

      const data = await apiFetch<RegisterResponse>(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      });

      signIn(data.accessToken, data.user);
      router.push(data.user.role === 'CITIZEN' ? '/inicio' : '/vicentino');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Não foi possível criar a conta.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface rounded-[20px] border border-border p-6 sm:p-8 shadow-sm space-y-5">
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

        {/* Alternador rápido entre Cidadão e Vicentino */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-[14px] bg-background border border-border">
          <button
            type="button"
            onClick={() => setProfile('cidadao')}
            className={`py-2 rounded-[10px] text-xs font-extrabold transition-colors cursor-pointer ${
              profile === 'cidadao' ? 'bg-brand text-white' : 'text-muted hover:text-foreground'
            }`}
          >
            Doador / Solicitante
          </button>
          <button
            type="button"
            onClick={() => setProfile('vicentino')}
            className={`py-2 rounded-[10px] text-xs font-extrabold transition-colors cursor-pointer ${
              profile === 'vicentino' ? 'bg-brand text-white' : 'text-muted hover:text-foreground'
            }`}
          >
            Vicentino
          </button>
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold text-foreground">Criar conta</h1>
          <p className="text-sm text-muted">
            {profile === 'cidadao'
              ? 'Preencha seus dados para doar ou solicitar itens.'
              : 'Informe seus dados e o código da sua conferência.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-1">
            <label htmlFor="name" className="block text-sm font-bold text-foreground">
              Nome completo
            </label>
            <input
              id="name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maria Oliveira"
              className="w-full h-11 px-4 rounded-[14px] border border-border bg-background/50 text-foreground focus:outline-none focus:border-brand"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="email" className="block text-sm font-bold text-foreground">
              E-mail
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maria@email.com"
              className="w-full h-11 px-4 rounded-[14px] border border-border bg-background/50 text-foreground focus:outline-none focus:border-brand"
            />
          </div>

        <div className="space-y-1">
            <label htmlFor="phone" className="block text-sm font-bold text-foreground">
              Telefone
            </label>
            <input
              id="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(17) 99999-9999"
              className="w-full h-11 px-4 rounded-[14px] border border-border bg-background/50 text-foreground focus:outline-none focus:border-brand"
            />
          </div>

        <div className="space-y-1">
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
              placeholder="Mínimo 6 caracteres"
              className="w-full h-11 px-4 rounded-[14px] border border-border bg-background/50 text-foreground focus:outline-none focus:border-brand"
            />
          </div>

          {profile === 'vicentino' && (
            <div className="space-y-1">
              <label htmlFor="accessCode" className="block text-sm font-bold text-foreground">
                Código da Conferência
              </label>
              <input
                id="accessCode"
                type="text"
                required
                value={accessCode}
                onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                placeholder="Ex: VC-8942"
                className="w-full h-11 px-4 rounded-[14px] border border-border bg-background/50 text-foreground uppercase focus:outline-none focus:border-brand"
              />
            </div>
          )}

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
            <UserPlus className="size-5" />
            {isSubmitting ? 'Criando conta...' : 'Cadastrar'}
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          Já tem uma conta?{' '}
          <Link href="/login" className="font-extrabold text-brand hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function CadastroPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CadastroForm />
    </Suspense>
  );
}