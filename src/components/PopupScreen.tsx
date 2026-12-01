import React from 'react';
import {
  Clock,
  MapPin,
  Coffee,
  Sprout,
  Dices,
  Feather,
  Award,
  Binoculars,
  Headphones,
  BookMarked,
  PenTool,
  CheckCircle2,
} from 'lucide-react';
import {POPUP_ACTIVITIES} from '../data/tagersData';
import {PopupActivity} from '../types/tagers';

interface PopupScreenProps {
  isPopupOpen: boolean;
  popupCheckedIn: boolean;
  onTogglePopupState: () => void;
  onCheckInPopup: () => void;
}

function renderActivityIcon(name: PopupActivity['iconName']) {
  switch (name) {
    case 'dice':
      return <Dices className="w-5 h-5" />;
    case 'feather':
      return <Feather className="w-5 h-5" />;
    case 'award':
      return <Award className="w-5 h-5" />;
    case 'binoculars':
      return <Binoculars className="w-4 h-4" />;
    case 'headphones':
      return <Headphones className="w-4 h-4" />;
    case 'book':
      return <BookMarked className="w-4 h-4" />;
    case 'pen':
      return <PenTool className="w-4 h-4" />;
  }
}

export const PopupScreen: React.FC<PopupScreenProps> = ({
  isPopupOpen,
  popupCheckedIn,
  onTogglePopupState,
  onCheckInPopup,
}) => {
  const activities = isPopupOpen ? POPUP_ACTIVITIES.active : POPUP_ACTIVITIES.passive;

  return (
    <section
      id="screen-popup"
      className="flex-1 p-4 pb-6 flex flex-col gap-4"
    >
      <div className="bg-white rounded-3xl overflow-visible shadow-warm border border-stone-100 flex flex-col shrink-0 h-auto">
        {/* Hero Card Pop-Up */}
        <div className="relative h-44 rounded-t-3xl overflow-hidden bg-gradient-to-br from-tagers-plum via-stone-800 to-tagers-olive flex items-center justify-center p-6 text-white text-center shrink-0">
          <div className="absolute inset-0 bg-black/25 mix-blend-multiply" />
          <div className="relative z-10 space-y-1">
            <div className="flex items-center justify-center gap-2 mb-1 flex-wrap">
              <span className="inline-block px-3 py-0.5 bg-tagers-mustard text-tagers-darkplum font-black text-[10px] tracking-wider uppercase rounded-full whitespace-nowrap">
                Parada Central #7
              </span>
              <span
                id="popup-hero-state-pill"
                className={
                  isPopupOpen
                    ? 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-tagers-olive text-white shadow-xs whitespace-nowrap'
                    : 'px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-700 text-white/90 whitespace-nowrap'
                }
              >
                {isPopupOpen ? 'Abierta Ahora' : 'Modo Pasivo (Cerrada)'}
              </span>
            </div>
            <h2 className="font-serif text-2xl font-bold">Pop-Up TAGERS</h2>
            <p className="text-xs text-white/90 italic font-serif">
              "Instalación creativa, arte en papel y recuerdos"
            </p>
          </div>
        </div>

        <div className="p-4 flex flex-col gap-4 shrink-0 h-auto">
          {/* Horarios Oficiales Block */}
          <div className="bg-gradient-to-br from-[#FCF0E6] to-white p-3.5 rounded-2xl border border-stone-200/80 shadow-xs shrink-0 h-auto">
            <div className="flex items-center justify-between pb-2 border-b border-stone-200/60 mb-2 gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <Clock className="w-4 h-4 text-tagers-olive shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider leading-none">
                    Horarios Oficiales:
                  </span>
                  <span className="text-xs font-extrabold text-stone-900 uppercase tracking-wide leading-tight mt-0.5 tabular-nums">
                    JUE - DOM: 14:00 – 18:00
                  </span>
                </div>
              </div>
              <span
                id="popup-detail-status-pill"
                className={
                  isPopupOpen
                    ? 'px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-tagers-olive/20 text-tagers-olive inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap'
                    : 'px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-stone-200 text-stone-600 inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap'
                }
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isPopupOpen ? 'bg-tagers-olive' : 'bg-stone-400'
                  }`}
                />
                {isPopupOpen ? 'Abierta ahora' : 'Cerrada temporalmente'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="bg-white/85 p-2 rounded-xl border border-stone-100">
                <span className="text-[9px] font-bold uppercase text-stone-400 block">
                  Días y Horario de Apertura
                </span>
                <span className="font-bold text-stone-800">Jueves a Domingo</span>
                <span className="block text-[10px] text-tagers-olive font-bold tabular-nums">
                  14:00 — 18:00 hrs
                </span>
              </div>
              <div className="bg-white/85 p-2 rounded-xl border border-stone-100">
                <span className="text-[9px] font-bold uppercase text-stone-400 block">
                  Días Cerrado
                </span>
                <span className="font-bold text-stone-700">Lunes a Miércoles</span>
                <span className="block text-[10px] text-stone-400">Cerrado</span>
              </div>
            </div>
          </div>

          {/* Location info block */}
          <div className="bg-tagers-cream/60 p-3 rounded-2xl border border-stone-200/60 flex items-center justify-between text-xs gap-2 shrink-0 h-auto">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-tagers-terracotta/15 text-tagers-terracotta flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-stone-900 block leading-tight">
                  Parque Tlacoquemécatl
                </span>
                <span className="text-[10px] text-stone-500 block">
                  Del Valle Centro, Benito Juárez, CDMX · Distancia: 0 m
                </span>
              </div>
            </div>
            <button
              id="popup-mode-quick-switch-btn"
              type="button"
              onClick={onTogglePopupState}
              className="text-[10px] font-bold px-2.5 py-1.5 bg-white hover:bg-stone-50 text-tagers-plum border border-stone-200 rounded-lg transition shrink-0 whitespace-nowrap cursor-pointer"
            >
              {isPopupOpen ? 'Cambiar a Pasivo (Cerrar)' : 'Cambiar a Activo (Abrir)'}
            </button>
          </div>

          {/* Dynamic Pop-Up Activities Section */}
          <div className="pt-1 shrink-0 h-auto">
            <div className="flex items-start justify-between mb-2.5 gap-2">
              <div>
                <h4 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-1.5">
                  {isPopupOpen ? (
                    <Coffee id="activities-header-icon" className="w-4 h-4 text-tagers-olive shrink-0" />
                  ) : (
                    <Sprout id="activities-header-icon" className="w-4 h-4 text-tagers-plum shrink-0" />
                  )}
                  <span id="activities-title">
                    {isPopupOpen ? 'Experiencia Activa en Pop-Up' : 'Experiencia Pasiva en Parque'}
                  </span>
                </h4>
                <p id="activities-subtitle" className="text-[10px] text-stone-500 font-sans mt-0.5">
                  {isPopupOpen
                    ? '3 experiencias exclusivas: pirinola de sorpresas, muro de recuerdos y arte en papel.'
                    : 'Actividades autónomas: avistamiento silencioso, audio-guía y diario digital.'}
                </p>
              </div>
              <span
                id="activities-status-indicator"
                className={
                  isPopupOpen
                    ? 'text-[9px] font-bold px-2 py-0.5 rounded-full bg-tagers-olive/20 text-tagers-olive shrink-0 whitespace-nowrap'
                    : 'text-[9px] font-bold px-2 py-0.5 rounded-full bg-stone-200 text-stone-600 shrink-0 whitespace-nowrap'
                }
              >
                {isPopupOpen ? 'MODO ACTIVO' : 'MODO PASIVO'}
              </span>
            </div>

            <div id="activities-list-container" className="flex flex-col gap-2.5 shrink-0">
              {activities.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl bg-white border border-stone-200/80 shadow-xs flex items-start gap-3 transition shrink-0 h-auto ${
                    isPopupOpen ? 'hover:border-tagers-olive/60' : 'hover:border-tagers-plum/50'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm shrink-0 ${item.iconColorClass}`}
                  >
                    {renderActivityIcon(item.iconName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`text-[9px] font-bold uppercase tracking-wider ${
                          isPopupOpen ? 'text-tagers-olive' : 'text-tagers-plum'
                        }`}
                      >
                        {item.category}
                      </span>
                      <span className="text-[9px] font-semibold px-2 py-0.5 rounded bg-tagers-cream text-stone-700 whitespace-nowrap shrink-0">
                        {item.badge}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-stone-900 leading-tight mt-0.5">
                      {item.title}
                    </h5>
                    <p className="text-[10px] text-stone-500 leading-snug mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Physical Check-In CTA */}
          <button
            id="btn-checkin-popup"
            type="button"
            onClick={onCheckInPopup}
            className={
              popupCheckedIn
                ? 'w-full bg-stone-200 text-stone-700 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-default min-h-[44px] shrink-0'
                : 'w-full bg-tagers-olive hover:bg-tagers-olive/90 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition cursor-pointer min-h-[44px] shrink-0'
            }
          >
            {popupCheckedIn ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-tagers-olive shrink-0" />
                <span>¡Visita registrada (+100 pts)!</span>
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Registrar visita a Pop-Up (+100 pts)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
