import React from 'react';
import {PieChart, Gift, Star, HelpCircle} from 'lucide-react';
import {PWAInstallButton} from './PWAInstallButton';

interface HeaderProps {
  district: string;
  userIsRewardsMember: boolean;
  userPoints: number;
  onLogoClick: () => void;
  onOpenAdmin: () => void;
  onOpenGuide: () => void;
  onUserPillClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  district,
  userIsRewardsMember,
  userPoints,
  onLogoClick,
  onOpenAdmin,
  onOpenGuide,
  onUserPillClick,
}) => {
  return (
    <header className="bg-tagers-olive text-white shrink-0 shadow-md sticky top-0 z-30 select-none">
      {/* District status & quick utility bar */}
      <div className="px-3.5 py-1.5 bg-stone-900/15 flex items-center justify-between text-[10.5px] font-medium tracking-wide gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="inline-block w-2 h-2 rounded-full bg-tagers-mustard shrink-0" />
          <div id="header-district-text" className="min-w-0 leading-tight flex flex-wrap items-baseline gap-x-1">
            <span className="font-semibold text-white">
              {district === 'Parque Tlacoquemécatl — Del Valle'
                ? 'Parque Tlacoquemécatl, Del Valle'
                : district}
            </span>
            <span className="text-[10px] text-white/80 whitespace-nowrap">
              · Quedan 5 días
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onOpenGuide}
            className="hover:text-tagers-mustard transition flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap cursor-pointer"
            title="Guía rápida de la gincana"
          >
            <HelpCircle className="w-2.5 h-2.5 shrink-0" />
            <span>Guía</span>
          </button>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hover:text-tagers-mustard transition flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap cursor-pointer"
            title="Panel Administrativo & BI"
          >
            <PieChart className="w-2.5 h-2.5 shrink-0" />
            <span>BI / Demo</span>
          </button>
        </div>
      </div>

      {/* Main brand & user member status pill */}
      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onLogoClick}
          className="flex items-center gap-2.5 text-left cursor-pointer min-w-0 flex-1"
        >
          <div className="w-12 h-12 rounded-full bg-[#5A2D3F] p-1 flex items-center justify-center shadow-inner border border-white/15 shrink-0">
            <img
              src="/brand/logo-icono.png"
              alt="TAGERS"
              className="w-full h-full object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
            />
          </div>
          <div className="min-w-0">
            <div className="leading-none flex items-center gap-1.5">
              <img
                src="/brand/logo-tagers.png"
                alt="TAGERS"
                className="h-10 sm:h-11 w-auto object-contain -my-2 shrink-0 brightness-0 invert drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]"
              />
              <span className="text-[9px] font-sans font-semibold tracking-widest px-1.5 py-0.5 bg-tagers-plum text-white rounded uppercase shrink-0">
                CDMX
              </span>
            </div>
            <p className="text-[10px] text-white/90 font-serif italic leading-snug mt-1">
              Pequeños encuentros, grandes recuerdos
            </p>
          </div>
        </button>

        {/* User profile badge (#user-status-pill) */}
        <div
          id="user-status-pill"
          role="button"
          tabIndex={0}
          onClick={onUserPillClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onUserPillClick();
            }
          }}
          title="Estado de socio TAGERS Member"
          className={
            userIsRewardsMember
              ? 'flex items-center gap-2 bg-tagers-plum/85 text-white border border-tagers-mustard/60 backdrop-blur-sm rounded-full pl-2 pr-3 py-1 cursor-pointer hover:bg-tagers-plum transition shadow-xs shrink-0'
              : 'flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full pl-2 pr-3 py-1 cursor-pointer hover:bg-white/25 transition border border-white/15 shrink-0'
          }
        >
          <div
            id="user-status-icon-wrapper"
            className="w-5 h-5 rounded-full bg-tagers-mustard text-tagers-darkplum flex items-center justify-center text-[10px] font-bold shadow-xs shrink-0"
          >
            {userIsRewardsMember ? (
              <Star className="w-3 h-3 fill-current" />
            ) : (
              <Gift className="w-3 h-3" />
            )}
          </div>
          <div className="text-right">
            <div
              id="user-role-label"
              className={`text-[10px] font-bold leading-none flex items-center justify-end gap-1 whitespace-nowrap ${
                userIsRewardsMember ? 'text-tagers-mustard' : 'text-white'
              }`}
            >
              {userIsRewardsMember ? (
                <>
                  <span>TAGERS Member</span>
                  <Star className="w-2.5 h-2.5 fill-current inline" />
                </>
              ) : (
                'Invitado'
              )}
            </div>
            <div
              id="user-points-label"
              className="text-[9px] text-white/85 leading-none mt-0.5 tabular-nums whitespace-nowrap"
            >
              {userPoints} pts
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
