'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { BrandLogo } from '@/components/brand-logo';
import { ProtectedRoute } from '@/components/protected-route';
import { useAuth } from '@/contexts/auth-context';

export default function InicioVicentinoPage() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  function handleLogout() {
    signOut();
    router.push('/login');
  }

  return (
    <ProtectedRoute allowedRoles={['VICENTINO', 'ADMIN']}>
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
            <div className="bg-brand text-white rounded-[16px] p-5 space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                    Conferência vinculada
                </p>
                <p className="text-lg font-extrabold">
                    {user?.conference?.name ?? 'Conferência Vicentina'}
                </p>
                {user?.conference?.city && (
                    <p className="text-xs text-white/80">
                    {user.conference.city} - {user.conference.state}
                    </p>
                )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}