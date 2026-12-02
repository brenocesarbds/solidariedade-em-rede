'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/brand-logo';

type ProfileOption = 'cidadao' | 'vicentino';

export default function PerfilAcessoPage() {
  const [selected, setSelected] = useState<ProfileOption>('cidadao');

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-surface rounded-[20px] border border-border p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Voltar
          </Link>
          <BrandLogo />
        </div>

        <div className="space-y-1.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
            Como você quer ajudar?
          </p>
          <h1 className="text-2xl font-extrabold text-foreground">
            Cada pessoa tem um papel nessa rede.
          </h1>
          <p className="text-sm text-muted">
            Escolha seu perfil para começar.
          </p>
        </div>

        <div className="space-y-3">
          {/* Card 1: Doador / Solicitante */}
          <button
            type="button"
            onClick={() => setSelected('cidadao')}
            className={`w-full text-left p-4 rounded-[14px] border-2 transition-colors flex items-start gap-3.5 ${
              selected === 'cidadao'
                ? 'border-brand bg-brand-soft/50'
                : 'border-border bg-surface hover:border-brand/40'
            }`}
          >
            <div className="size-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <HeartHandshake className="size-5" />
            </div>
            <div>
              <p className="font-extrabold text-foreground">Doador / Solicitante</p>
              <p className="text-xs text-muted mt-0.5">
                Doe itens essenciais ou solicite apoio para você ou sua família.
              </p>
            </div>
          </button>

        <button
            type="button"
            onClick={() => setSelected('vicentino')}
            className={`w-full text-left p-4 rounded-[14px] border-2 transition-colors flex items-start gap-3.5 ${
              selected === 'vicentino'
                ? 'border-brand bg-brand-soft/50'
                : 'border-border bg-surface hover:border-brand/40'
            }`}
          >
            <div className="size-10 rounded-xl bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <p className="font-extrabold text-foreground">Vicentino</p>
              <p className="text-xs text-muted mt-0.5">
                Gerencie doações, coletas, estoque e empréstimos da sua conferência.
              </p>
            </div>
          </button>
        </div>

        <Link
          href={`/cadastro?perfil=${selected}`}
          className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-brand hover:bg-brand-hover text-white font-extrabold text-[15px] transition-colors"
        >
          <span>
            {selected === 'cidadao'
              ? 'Continuar como Doador/Solicitante'
              : 'Continuar como Vicentino'}
          </span>
          <ArrowRight className="size-5" />
        </Link>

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