import React from 'react';
import {Coins, Check, Feather} from 'lucide-react';
import {Bird, HotspotId} from '../types/tagers';

interface AdventureScreenProps {
  birds: Bird[];
  userPoints: number;
  onSelectBirdFromMiniRow: (birdId: HotspotId) => void;
  onSearchBirdFromList: (birdId: HotspotId) => void;
}

export const AdventureScreen: React.FC<AdventureScreenProps> = ({
  birds,
  userPoints,
  onSelectBirdFromMiniRow,
  onSearchBirdFromList,
}) => {
  const foundCount = birds.filter((b) => b.discovered).length;
  const percentage = Math.round((foundCount / birds.length) * 100);

  return (
    <section
      id="screen-adventure"
      className="flex-1 p-4 pb-6 flex flex-col gap-4"
    >
      {/* Header Summary Card */}
      <div className="bg-white rounded-3xl p-5 shadow-warm border border-stone-100 relative overflow-visible h-auto shrink-0">
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          <div className="absolute right-0 top-0 w-32 h-32 bg-tagers-olive/10 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3 gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-tagers-olive">
              Tus logros
            </span>
            <span
              id="adventure-reward-points-badge"
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-tagers-plum/10 text-tagers-plum inline-flex items-center gap-1.5 tabular-nums whitespace-nowrap shrink-0"
            >
              <Coins className="w-3.5 h-3.5 text-tagers-mustard shrink-0" />
              <span>{userPoints} Puntos</span>
            </span>
          </div>

          <h2 className="font-serif text-2xl font-bold text-stone-900 leading-tight">
            6 Pajaritos de TAGERS
          </h2>
          <p id="adventure-progress-text" className="text-xs text-stone-500 mt-1 leading-relaxed">
            {foundCount === 6
              ? '¡Felicidades! Has completado la colección del parque. Presenta tu cupón en caja.'
              : `Has avistado ${foundCount} de 6 especies representativas en Parque Tlacoquemécatl.`}
          </p>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs font-bold mb-1.5">
              <span>Progreso de captura</span>
              <span id="adventure-percentage-text" className="tabular-nums">
                {percentage}%
              </span>
            </div>
            <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden p-0.5 border border-stone-200">
              <div
                id="adventure-progress-bar"
                className="h-full bg-gradient-to-r from-tagers-mustard via-tagers-olive to-tagers-terracotta rounded-full transition-all duration-500"
                style={{width: `${percentage}%`}}
              />
            </div>
          </div>

          {/* 6 Birds Mini Status Avatar Row */}
          <div
            id="bird-status-mini-row"
            className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-stone-100"
          >
            {birds.map((bird) => (
              <button
                key={bird.id}
                type="button"
                onClick={() => onSelectBirdFromMiniRow(bird.id)}
                className="flex flex-col items-center gap-1 cursor-pointer group min-w-0"
              >
                <div
                  className={
                    bird.discovered
                      ? 'w-8 h-8 rounded-full bg-tagers-olive text-white flex items-center justify-center font-bold text-xs shadow-sm border border-white shrink-0'
                      : 'w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border shadow-xs group-hover:scale-105 transition tabular-nums shrink-0'
                  }
                  style={
                    bird.discovered
                      ? undefined
                      : {
                          backgroundColor: bird.badgeBgColor,
                          color: bird.badgeTextColor,
                          borderColor: bird.badgeBorderColor ?? 'rgba(0,0,0,0.08)',
                        }
                  }
                >
                  {bird.discovered ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : bird.id}
                </div>
                <span className="text-[10px] font-medium text-stone-600 leading-tight truncate max-w-full">
                  {bird.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bird Cards Collection List */}
      <div className="flex flex-col gap-3 shrink-0 h-auto pb-2">
        <h3 className="font-serif text-base font-bold text-stone-900 flex items-center justify-between">
          <span>Expedición de Parque</span>
          <span className="text-xs font-sans font-medium text-stone-400">Puntos 1 al 6</span>
        </h3>

        <div id="birds-list-container" className="flex flex-col gap-2.5 shrink-0">
          {birds.map((bird) => (
            <div
              key={bird.id}
              className="bg-white p-3.5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center justify-between gap-3 shrink-0 h-auto"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shadow-xs border shrink-0"
                  style={{
                    backgroundColor: bird.discovered ? '#8F993E' : bird.bgColor,
                    color: bird.discovered ? '#FFFFFF' : bird.iconColor,
                    borderColor: bird.discovered ? 'rgba(0,0,0,0.1)' : (bird.borderColor ?? 'rgba(0,0,0,0.08)'),
                  }}
                >
                  {bird.discovered ? (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  ) : (
                    <Feather className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className="px-1.5 py-0.5 rounded text-[9px] font-bold shadow-xs border tabular-nums"
                      style={{
                        backgroundColor: bird.discovered ? '#8F993E' : bird.badgeBgColor,
                        color: bird.discovered ? '#FFFFFF' : bird.badgeTextColor,
                        borderColor: bird.discovered ? 'transparent' : (bird.badgeBorderColor ?? 'transparent'),
                      }}
                    >
                      #{bird.id}
                    </span>
                    <span className="text-xs font-bold text-stone-900">{bird.name}</span>
                    <span className="text-[9px] font-medium text-stone-400">
                      · {bird.shortColor}
                    </span>
                  </div>
                  <p className="text-[10px] text-stone-500 line-clamp-1 mt-0.5">{bird.clue}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSearchBirdFromList(bird.id)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition shrink-0 whitespace-nowrap cursor-pointer min-h-[36px] ${
                  bird.discovered
                    ? 'border-tagers-olive/40 bg-tagers-olive/10 text-tagers-olive hover:bg-tagers-olive/20'
                    : 'border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
              >
                {bird.discovered ? 'Ver' : 'Buscar'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
