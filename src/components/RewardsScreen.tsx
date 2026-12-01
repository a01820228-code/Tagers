import React from 'react';
import {Lock, Unlock, Wallet, Gift, Coins, Award, Feather} from 'lucide-react';
import {REWARD_BENEFITS} from '../data/tagersData';

interface RewardsScreenProps {
  foundCount: number;
  onSaveToWallet: () => void;
}

export const RewardsScreen: React.FC<RewardsScreenProps> = ({
  foundCount,
  onSaveToWallet,
}) => {
  const isUnlocked = foundCount >= 6;
  const remaining = Math.max(0, 6 - foundCount);

  return (
    <section
      id="screen-rewards"
      className="flex-1 p-4 pb-6 flex flex-col gap-4"
    >
      {/* Official Welcome Coupon Card */}
      <div className="bg-gradient-to-br from-tagers-plum via-tagers-darkplum to-stone-900 rounded-3xl p-6 text-white shadow-2xl relative overflow-visible h-auto shrink-0 border border-white/10">
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-tagers-mustard/10 blur-xl" />
          <div className="absolute -left-6 -top-6 w-32 h-32 rounded-full bg-tagers-olive/20 blur-xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center w-full">
          <h2 className="font-serif text-3xl font-black text-tagers-mustard tracking-tight leading-tight">
            15% DE DESCUENTO
          </h2>
          <p className="text-xs text-white/90 font-serif italic mt-1 max-w-xs leading-snug">
            Válido para tu consumo en sucursales permanentes TAGERS (no aplicable en la casita
            Pop-Up del parque)
          </p>

          {/* Digital QR Code Box */}
          <div className="my-4 p-2.5 bg-white rounded-2xl shadow-xl border-4 border-tagers-mustard/80 flex items-center justify-center shrink-0">
            <div
              id="coupon-qr-box"
              className={`w-40 h-40 bg-stone-900 rounded-xl p-2 flex items-center justify-center relative transition-opacity ${
                isUnlocked ? 'opacity-100' : 'opacity-85'
              }`}
            >
              <svg className="w-36 h-36 fill-white" viewBox="0 0 100 100" aria-label="Código QR TAGERS">
                <path d="M5,5 h30 v30 h-30 z M10,10 v20 h20 v-20 z M15,15 h10 v10 h-10 z" />
                <path d="M65,5 h30 v30 h-30 z M70,10 v20 h20 v-20 z M75,15 h10 v10 h-10 z" />
                <path d="M5,65 h30 v30 h-30 z M10,70 v20 h20 v-20 z M15,75 h10 v10 h-10 z" />
                <circle cx="45" cy="15" r="3" />
                <circle cx="55" cy="15" r="3" />
                <circle cx="45" cy="25" r="3" />
                <circle cx="55" cy="35" r="3" />
                <circle cx="20" cy="45" r="3" />
                <circle cx="25" cy="55" r="3" />
                <circle cx="45" cy="45" r="4" />
                <circle cx="55" cy="55" r="4" />
                <circle cx="45" cy="65" r="3" />
                <circle cx="70" cy="50" r="3" />
                <circle cx="85" cy="50" r="3" />
                <circle cx="65" cy="70" r="4" />
                <circle cx="75" cy="85" r="3" />
                <circle cx="85" cy="75" r="4" />
                <circle cx="50" cy="85" r="3" />
                <circle cx="50" cy="75" r="3" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-tagers-plum flex items-center justify-center text-tagers-mustard border-2 border-white shadow">
                  <Feather className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Lock / Unlock Status Notice */}
          <div
            id="coupon-requirement-notice"
            className="bg-black/40 backdrop-blur-md px-3 py-2 rounded-xl text-[11px] text-white/90 border border-white/10 w-full mb-3 flex items-center justify-center gap-2 shrink-0"
          >
            {isUnlocked ? (
              <Unlock id="coupon-lock-icon" className="w-3.5 h-3.5 text-tagers-mustard shrink-0" />
            ) : (
              <Lock id="coupon-lock-icon" className="w-3.5 h-3.5 text-stone-400 shrink-0" />
            )}
            <span
              id="coupon-status-text"
              className={isUnlocked ? 'text-tagers-mustard font-bold' : ''}
            >
              {isUnlocked
                ? '¡Cupón 100% ACTIVO! Escanea el QR al ordenar'
                : `Encuentra ${remaining} pajaritos más para desbloquear`}
            </span>
          </div>

          <button
            type="button"
            onClick={onSaveToWallet}
            className="w-full bg-tagers-mustard hover:bg-yellow-400 text-tagers-darkplum font-black py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg transition cursor-pointer min-h-[44px] shrink-0"
          >
            <Wallet className="w-4 h-4 shrink-0" />
            <span>Guardar en TAGERS Rewards</span>
          </button>
        </div>
      </div>

      {/* Loyalty Rewards Tiers Section */}
      <div className="bg-white rounded-3xl p-5 shadow-warm border border-stone-100 shrink-0 h-auto">
        <h3 className="font-serif text-sm font-bold text-stone-900 mb-3 flex items-center gap-1.5">
          <Gift className="w-4 h-4 text-tagers-terracotta shrink-0" />
          <span>Catálogo de Beneficios Locales</span>
        </h3>

        <div className="space-y-2.5">
          {REWARD_BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className="flex items-center justify-between p-3 rounded-2xl bg-tagers-cream/40 border border-stone-200/50 gap-2"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${benefit.iconBgClass}`}
                >
                  {benefit.iconName === 'gift' ? (
                    <Gift className="w-4 h-4" />
                  ) : benefit.iconName === 'coins' ? (
                    <Coins className="w-4 h-4" />
                  ) : (
                    <Award className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-stone-800">{benefit.title}</h4>
                  <p className="text-[10px] text-stone-500">{benefit.subtitle}</p>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold shrink-0 whitespace-nowrap tabular-nums ${benefit.badgeClass}`}
              >
                {benefit.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
