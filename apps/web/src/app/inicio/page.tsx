'use client';

import { LogOut, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/contexts/auth-context';

export default function InicioCidadaoPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  function handleLogout() {
    signOut();
    router.push('/login');
  }

  return (
    <ProtectedRoute allowedRoles={['CITIZEN']}>
      <div className="min-h-screen bg-background p-6 md:p-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <header className="flex items-center justify-between">
            <BrandLogo />
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[12px] border border-border bg-surface text-sm font-bold text-muted hover:text-foreground cursor-pointer"
            >
              <LogOut className="size-4" />
              Sair
            </button>
          </header>

          <div className="rounded-[20px] bg-surface border border-border p-6 space-y-4">
            <h1 className="text-2xl font-extrabold text-foreground">
              Bom dia, {user?.name.split(' ')[0]}!
            </h1>
            <p className="text-sm text-muted">
              O que você deseja fazer hoje? Você pode doar itens ou solicitar apoio da rede.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-[14px] bg-brand hover:bg-brand-hover text-white font-extrabold text-sm cursor-pointer"
              >
                <Plus className="size-4" />
                Quero Doar
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] rounded-[14px] border-2 border-brand text-brand hover:bg-brand-soft font-extrabold text-sm cursor-pointer"
              >
                <Plus className="size-4" />
                Quero Solicitar
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}