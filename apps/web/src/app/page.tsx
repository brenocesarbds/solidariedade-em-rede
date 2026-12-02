import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  RefreshCw,
} from "lucide-react";
import { apiFetch } from "@/lib/api";

type HealthResponse = {
  status: string;
  database: string;
  service: string;
  timestamp: string;
};

async function getApiHealth(): Promise<HealthResponse | null> {
  try {
    return await apiFetch<HealthResponse>("/health", { cache: "no-store" });
  } catch {
    return null;
  }
}

export default async function Home() {
  const health = await getApiHealth();
  const isOnline = health?.status === "ok" && health?.database === "up";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between px-6 py-6 md:px-12 md:py-10">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="size-9 rounded-xl bg-brand flex items-center justify-center text-white shadow-sm">
            <HeartHandshake className="size-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-black text-base tracking-tight text-foreground">
              solidariedade
            </span>
            <span className="font-bold text-[11px] tracking-wider text-brand">
              EM REDE
            </span>
          </div>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold border ${
            isOnline
              ? "bg-brand-soft text-brand border-brand/20"
              : "bg-amber-50 text-amber-800 border-amber-200"
          }`}
        >
          {isOnline ? (
            <>
              <CheckCircle2 className="size-3.5" />
              API + Banco online
            </>
          ) : (
            <>
              <AlertCircle className="size-3.5" />
              API offline
            </>
          )}
        </div>
      </header>

      <main className="w-full max-w-5xl mx-auto my-8 md:my-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Bloco visual — mobile-first fiel ao Figma, expandido no desktop */}
        <div className="relative h-72 sm:h-80 md:h-[440px] w-full rounded-[20px] overflow-hidden bg-gradient-to-br from-brand via-[#1d5e46] to-[#133d2e] p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 text-white/80 text-xs font-bold uppercase tracking-wider">
            <span>SSVP • Comunidade Vicentina</span>
          </div>

          <div className="my-auto text-white space-y-2 max-w-xs">
            <p className="text-2xl md:text-3xl font-extrabold leading-tight">
              Cuidado que circula entre famílias.
            </p>
            <p className="text-sm text-white/80">
              Saúde e mobilidade, móveis, alimentos e roupas conectados a quem
              mais precisa.
            </p>
          </div>

          <div className="inline-flex self-start items-center gap-1.5 bg-surface text-brand px-3.5 py-2 rounded-full text-xs font-extrabold shadow-sm">
            <HeartHandshake className="size-4" />
            Juntos, o cuidado vai mais longe.
          </div>
        </div>

        {/* Bloco de propósito e CTA */}
        <div className="flex flex-col gap-5">
          <div className="space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
              Bem-vindo à Solidariedade em Rede
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-foreground">
              Sua ajuda se transforma em cuidado.
            </h1>
            <p className="text-[15px] leading-relaxed text-muted">
              Conectamos doadores e Vicentinos para levar alimentos, roupas,
              móveis, equipamentos de saúde e mais autonomia às famílias
              assistidas.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-[14px] bg-brand-soft p-4">
            <RefreshCw className="size-6 shrink-0 text-brand" />
            <p className="text-[13px] leading-snug text-brand font-semibold">
              Doar, cuidar e compartilhar de novo. Equipamentos podem ajudar
              muitas famílias.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Link
              href="/perfil-acesso"
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[14px] bg-brand hover:bg-brand-hover text-white font-extrabold text-[15px] transition-colors flex-1"
            >
              <ArrowRight className="size-5" />
              Entrar na rede
            </Link>
          </div>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center text-xs text-muted pt-4 border-t border-border">
        Uma iniciativa da Sociedade de São Vicente de Paulo.
      </footer>
    </div>
  );
}
