import { HeartHandshake } from 'lucide-react';

export function BrandLogo() {
  return (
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
  );
}