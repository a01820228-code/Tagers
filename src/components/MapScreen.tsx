import React, {useState} from 'react';
import {
  ToggleLeft,
  ToggleRight,
  Search,
  Map as MapIcon,
  Compass,
  X,
  Footprints,
  Award,
  Camera,
  RotateCw,
  Coffee,
  Feather,
} from 'lucide-react';
import {Bird, HotspotId} from '../types/tagers';
import {ACTIVE_MAP_ZONES, MAP_IMAGES} from '../data/tagersData';

interface MapScreenProps {
  birds: Bird[];
  isPopupOpen: boolean;
  isMapZoomed: boolean;
  selectedHotspotId: HotspotId | null;
  sheetOpen: boolean;
  onTogglePopupState: () => void;
  onSelectHotspot: (id: HotspotId) => void;
  onFocusCurrentParcel: () => void;
  onResetMapZoom: () => void;
  onCloseSheet: () => void;
  onOpenClosestBird: () => void;
  onAttemptBirdCapture: () => void;
  onNavigateToPopupTab: () => void;
}

export const MapScreen: React.FC<MapScreenProps> = ({
  birds,
  isPopupOpen,
  isMapZoomed,
  selectedHotspotId,
  sheetOpen,
  onTogglePopupState,
  onSelectHotspot,
  onFocusCurrentParcel,
  onResetMapZoom,
  onCloseSheet,
  onOpenClosestBird,
  onAttemptBirdCapture,
  onNavigateToPopupTab,
}) => {
  const [hoveredHotspotId, setHoveredHotspotId] = useState<HotspotId | null>(null);
  const zones = ACTIVE_MAP_ZONES;
  const foundCount = birds.filter((b) => b.discovered).length;

  const activeZone = selectedHotspotId ? zones[selectedHotspotId] : null;
  const zoomTransform =
    isMapZoomed && activeZone
      ? `scale(${activeZone.zoomScale}) translate(${50 - activeZone.left}%, ${
          50 - (11.318 + activeZone.top * 0.77364)
        }%)`
      : 'scale(1) translate(0%, 0%)';

  const focusTargetId: HotspotId = selectedHotspotId || 1;
  const focusLabel =
    focusTargetId === 7
      ? 'Pop-Up'
      : birds.find((b) => b.id === focusTargetId)?.name || 'Parcela';

  const selectedBird =
    selectedHotspotId && selectedHotspotId !== 7
      ? birds.find((b) => b.id === selectedHotspotId) || null
      : null;

  const getIslandFilter = (id: HotspotId) => {
    if (selectedHotspotId === id) {
      return 'drop-shadow(0 6px 12px rgba(90, 45, 63, 0.36)) brightness(1.06)';
    }
    if (hoveredHotspotId === id) {
      return 'drop-shadow(0 5px 10px rgba(90, 45, 63, 0.28)) brightness(1.04)';
    }
    return 'none';
  };

  const outerIslandIds: Array<1 | 2 | 3 | 4 | 5 | 6> = [1, 2, 3, 4, 5, 6];

  return (
    <section
      id="screen-map"
      className="flex-1 flex flex-col relative w-full h-full overflow-hidden"
    >
      {/* Contextual Bar: Pop-Up Status, Real-Time Hours & Quick Switch */}
      <div className="px-3.5 py-2 bg-white/95 backdrop-blur-md border-b border-stone-200/80 flex items-center justify-between text-xs shrink-0 z-20 shadow-xs gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              id="popup-status-badge"
              className={
                isPopupOpen
                  ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-tagers-olive/20 text-tagers-olive inline-flex items-center gap-1 shrink-0 whitespace-nowrap'
                  : 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-stone-200 text-stone-600 inline-flex items-center gap-1 shrink-0 whitespace-nowrap'
              }
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isPopupOpen ? 'bg-tagers-olive' : 'bg-stone-400'
                }`}
              />
              {isPopupOpen ? 'Abierta ahora' : 'Cerrada'}
            </span>
            <span
              id="popup-live-hours-summary"
              className="text-[10px] font-medium text-stone-500 truncate tabular-nums"
            >
              {isPopupOpen ? 'Jue - Dom: 14:00 - 18:00' : 'Abre Jueves 14:00 hrs'}
            </span>
          </div>
          <span
            id="popup-status-banner-text"
            className="text-[11px] text-stone-600 truncate font-serif italic"
          >
            {isPopupOpen
              ? '¡Pop-Up abierta (14:00 - 18:00)!'
              : 'Pop-Up en reposo. Modo pasivo activo en Parque Tlacoquemécatl'}
          </span>
        </div>

        <button
          type="button"
          onClick={onTogglePopupState}
          title="Conmutar entre Modo Activo y Modo Pasivo"
          className="text-[11px] font-semibold text-tagers-plum hover:text-tagers-terracotta transition flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 px-2.5 py-1.5 rounded-lg border border-stone-200 shrink-0 whitespace-nowrap cursor-pointer"
        >
          {isPopupOpen ? (
            <ToggleRight id="popup-switch-icon" className="w-4 h-4 text-tagers-olive shrink-0" />
          ) : (
            <ToggleLeft id="popup-switch-icon" className="w-4 h-4 text-stone-400 shrink-0" />
          )}
          <span id="popup-switch-label" className="text-[10px] font-bold">
            {isPopupOpen ? 'Modo Activo' : 'Modo Pasivo'}
          </span>
        </button>
      </div>

      {/* Interactive Zoomable Map Canvas */}
      <div
        id="map-viewport"
        className="relative flex-1 bg-tagers-cream overflow-hidden flex items-center justify-center select-none p-2"
      >
        {/* Contenedor cuadrado 1:1 con transform de zoom 3.0x */}
        <div
          id="map-zoom-target"
          className="relative w-full max-w-full aspect-square flex items-center justify-center"
          style={{transform: zoomTransform}}
        >
          {/* Capa 1 (Fondo): /mapa/calles.svg */}
          <img
            src={MAP_IMAGES.calles}
            alt="Fondo y senderos del Parque Tlacoquemécatl"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-0"
          />

          {/* Marco proporcional alineado exactamente sobre calles.svg (1000 : 773.64) */}
          <div className="relative w-full aspect-[1000/773.64]">
            {/* Capa 2: 6 Islas exteriores */}
            {outerIslandIds.map((id) => {
              const z = zones[id];
              const bird = birds.find((b) => b.id === id);
              return (
                <img
                  key={`island-img-${id}`}
                  src={MAP_IMAGES.islas[id]}
                  alt={`Isla ${id}: ${bird?.name || ''}`}
                  className="pointer-events-none select-none z-10 transition-[filter] duration-200"
                  style={{
                    position: 'absolute',
                    left: `${z.boxLeft}%`,
                    top: `${z.boxTop}%`,
                    width: `${z.width}%`,
                    height: `${z.height}%`,
                    objectFit: 'contain',
                    filter: getIslandFilter(id),
                  }}
                />
              );
            })}

            {/* Capa 3: Isla central (Pasivo vs Activo con transición suave de opacidad) */}
            <img
              id="map-img-passive"
              src={MAP_IMAGES.centroPasivo}
              alt="Isla Central TAGERS Modo Pasivo"
              className={`pointer-events-none select-none z-20 transition-all duration-300 ${
                isPopupOpen ? 'opacity-0' : 'opacity-100'
              }`}
              style={{
                position: 'absolute',
                left: `${zones[7].boxLeft}%`,
                top: `${zones[7].boxTop}%`,
                width: `${zones[7].width}%`,
                height: `${zones[7].height}%`,
                objectFit: 'contain',
                filter: getIslandFilter(7),
              }}
            />
            <img
              id="map-img-active"
              src={MAP_IMAGES.centroActivo}
              alt="Isla Central TAGERS Pop-Up Activa"
              className={`pointer-events-none select-none z-20 transition-all duration-300 ${
                isPopupOpen ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                position: 'absolute',
                left: `${zones[7].boxLeft}%`,
                top: `${zones[7].boxTop}%`,
                width: `${zones[7].width}%`,
                height: `${zones[7].height}%`,
                objectFit: 'contain',
                filter: getIslandFilter(7),
              }}
            />

            {/* Capa 4 (Superior): Áreas clicables transparentes sobre las 6 islas exteriores y la isla central */}
            {([1, 2, 3, 4, 5, 6, 7] as HotspotId[]).map((id) => {
              const z = zones[id];
              const bird = id !== 7 ? birds.find((b) => b.id === id) : null;
              const label =
                id === 7
                  ? 'Punto 7: Pop-Up Central TAGERS'
                  : `Pajarito ${id}: ${bird?.name || ''}`;

              return (
                <button
                  key={`hotspot-btn-${id}`}
                  type="button"
                  data-id={id}
                  aria-label={label}
                  title={label}
                  onClick={() => onSelectHotspot(id)}
                  onMouseEnter={() => setHoveredHotspotId(id)}
                  onMouseLeave={() =>
                    setHoveredHotspotId((curr) => (curr === id ? null : curr))
                  }
                  className={`hotspot-node hotspot-${id} hotspot-zone z-30 cursor-pointer touch-manipulation border-0 outline-none bg-transparent`}
                  style={{
                    position: 'absolute',
                    left: `${z.boxLeft}%`,
                    top: `${z.boxTop}%`,
                    width: `${z.width}%`,
                    height: `${z.height}%`,
                    clipPath: z.clipPath,
                    WebkitTapHighlightColor: 'transparent',
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Floating Quick Navigation Controls (Parcel 3.0x Focus & Full Map Reset) */}
        <div
          id="map-zoom-controls-wrapper"
          className="absolute top-3 inset-x-3 z-30 flex items-center justify-between pointer-events-none gap-2"
        >
          <button
            id="btn-focus-parcel"
            type="button"
            onClick={onFocusCurrentParcel}
            className="bg-white/95 hover:bg-white text-stone-800 shadow-md border border-stone-200/90 rounded-full px-3 py-1.5 text-[11px] font-bold flex items-center gap-1.5 transition-all backdrop-blur-sm pointer-events-auto whitespace-nowrap cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-tagers-plum shrink-0" />
            <span id="btn-focus-parcel-text">Ver a {focusLabel}</span>
          </button>

          <button
            id="btn-reset-map-zoom"
            type="button"
            onClick={onResetMapZoom}
            className={`bg-white/95 hover:bg-white text-stone-800 shadow-md border border-stone-200/90 rounded-full px-3 py-1.5 text-[11px] font-bold flex items-center gap-1.5 transition-all backdrop-blur-sm ml-auto whitespace-nowrap cursor-pointer ${
              isMapZoomed
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5 text-tagers-olive shrink-0" />
            <span>Ver mapa completo</span>
          </button>
        </div>
      </div>

      {/* Floating Quick Status HUD Bar */}
      <div className="px-4 py-2 bg-gradient-to-t from-tagers-cream via-tagers-cream to-transparent shrink-0">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-warm border border-stone-200/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-tagers-plum/10 text-tagers-plum flex items-center justify-center text-lg font-bold shrink-0 tabular-nums">
              <span id="hud-found-count">{foundCount}</span>
              <span className="text-xs text-stone-400">/6</span>
            </div>
            <div className="min-w-0">
              <h4 id="hud-status-title" className="text-xs font-bold text-stone-900 leading-tight truncate">
                {foundCount === 0
                  ? 'Aventura Iniciada'
                  : foundCount < 6
                  ? `¡Excelente! Llevas ${foundCount} de 6`
                  : '¡Completaste la Bitácora!'}
              </h4>
              <p id="hud-status-subtitle" className="text-[11px] text-stone-500 truncate">
                {foundCount === 0
                  ? 'Toca un pajarito en el mapa para buscarlo'
                  : foundCount < 6
                  ? `Te faltan ${6 - foundCount} para tu 15% OFF`
                  : 'Cupón 15% desbloqueado en Recompensas'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenClosestBird}
            className="bg-tagers-olive hover:bg-tagers-olive/90 text-white text-xs font-bold px-3 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm shrink-0 whitespace-nowrap cursor-pointer min-h-[38px]"
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>Siguiente</span>
          </button>
        </div>
      </div>

      {/* SLIDE-UP BOTTOM SHEET: Bird or Central Pop-Up Details */}
      <div
        id="hotspot-detail-sheet"
        aria-hidden={!sheetOpen}
        className={`absolute inset-x-0 bottom-0 z-40 bg-white rounded-t-3xl shadow-floating border-t border-stone-100 p-5 transform transition-transform duration-300 ease-out ${
          sheetOpen && selectedHotspotId ? 'translate-y-0' : 'translate-y-full pointer-events-none'
        }`}
      >
        <div
          className="w-12 h-1.5 bg-stone-300 rounded-full mx-auto mb-3 cursor-pointer"
          onClick={onCloseSheet}
          role="button"
          tabIndex={0}
          aria-label="Cerrar tarjeta"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onCloseSheet();
          }}
        />

        {selectedHotspotId === 7 ? (
          <>
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  id="sheet-avatar-bg"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-xs border border-stone-200 bg-tagers-cream text-tagers-terracotta shrink-0"
                >
                  <Coffee id="sheet-bird-icon" className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      id="sheet-badge-id"
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-tagers-terracotta text-white whitespace-nowrap"
                    >
                      Punto Central #7
                    </span>
                    <span
                      id="sheet-status-tag"
                      className={
                        isPopupOpen
                          ? 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-tagers-olive/20 text-tagers-olive whitespace-nowrap'
                          : 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-100 text-stone-600 whitespace-nowrap'
                      }
                    >
                      {isPopupOpen ? 'Abierta Ahora' : 'Modo Pasivo (Cerrada)'}
                    </span>
                  </div>
                  <h3 id="sheet-title" className="font-serif text-lg font-bold text-stone-900 leading-tight mt-0.5">
                    Pop-Up TAGERS
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseSheet}
                aria-label="Cerrar detalle"
                className="w-8 h-8 rounded-full bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p
              id="sheet-clue"
              className="text-xs text-stone-600 leading-relaxed bg-tagers-cream/60 p-3 rounded-xl border border-stone-200/50 mb-3 italic"
            >
              Horario: Jueves a Domingo de 14:00 a 18:00 hrs. Espacio creativo con muro de recuerdos,
              dinámicas con pirinola y arte en papel.
            </p>

            <div className="flex items-center justify-between text-[11px] text-stone-500 mb-4 px-1">
              <span className="flex items-center gap-1.5">
                <Footprints className="w-3.5 h-3.5 text-tagers-olive shrink-0" />
                <span id="sheet-distance">0 m (Parque Tlacoquemécatl)</span>
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-tagers-olive">
                <Award className="w-3.5 h-3.5 text-tagers-mustard shrink-0" />
                +100 pts TAGERS
              </span>
            </div>

            <div id="sheet-action-container" className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onNavigateToPopupTab}
                className="col-span-2 bg-tagers-terracotta hover:bg-tagers-terracotta/90 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition cursor-pointer min-h-[44px]"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Ver Horarios & Actividades de la Pop-Up</span>
              </button>
            </div>
          </>
        ) : selectedBird ? (
          <>
            <div className="flex items-start justify-between mb-3 gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  id="sheet-avatar-bg"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-xs transition-colors duration-200 border shrink-0"
                  style={{
                    backgroundColor: selectedBird.bgColor,
                    color: selectedBird.iconColor,
                    borderColor: selectedBird.borderColor ?? 'rgba(255,255,255,0.2)',
                  }}
                >
                  <Feather id="sheet-bird-icon" className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      id="sheet-badge-id"
                      className="px-2 py-0.5 rounded-md text-[10px] font-bold border whitespace-nowrap"
                      style={{
                        backgroundColor: selectedBird.badgeBgColor,
                        color: selectedBird.badgeTextColor,
                        borderColor: selectedBird.badgeBorderColor ?? 'transparent',
                      }}
                    >
                      Pajarito #{selectedBird.id}
                    </span>
                    <span
                      id="sheet-status-tag"
                      className={
                        selectedBird.discovered
                          ? 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-tagers-olive/20 text-tagers-olive whitespace-nowrap'
                          : 'px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-100 text-stone-600 whitespace-nowrap'
                      }
                    >
                      {selectedBird.discovered ? 'Descubierto ✨' : 'Pendiente de captura'}
                    </span>
                  </div>
                  <h3 id="sheet-title" className="font-serif text-lg font-bold text-stone-900 leading-tight mt-0.5">
                    {selectedBird.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseSheet}
                aria-label="Cerrar detalle"
                className="w-8 h-8 rounded-full bg-stone-100 text-stone-400 hover:text-stone-700 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 bg-tagers-cream/60 p-3 rounded-xl border border-stone-200/50 mb-3">
              <p id="sheet-clue" className="text-xs text-stone-600 leading-relaxed italic flex-1">
                "{selectedBird.clue}"
              </p>
              {selectedBird.discovered &&
                selectedBird.photoUrl &&
                selectedBird.photoUrl !== 'simulated_photo' && (
                  <img
                    src={selectedBird.photoUrl}
                    alt={`Foto capturada de ${selectedBird.name}`}
                    className="w-12 h-12 rounded-xl object-cover border border-stone-200 shrink-0"
                  />
                )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-stone-500 mb-4 px-1">
              <span className="flex items-center gap-1.5">
                <Footprints className="w-3.5 h-3.5 text-tagers-olive shrink-0" />
                <span id="sheet-distance" className="tabular-nums">
                  {selectedBird.distance}
                </span>
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-tagers-mustard shrink-0" />
                <span className="tabular-nums">+30 pts TAGERS</span>
              </span>
            </div>

            <div id="sheet-action-container" className="grid grid-cols-2 gap-2">
              {selectedBird.discovered ? (
                <button
                  type="button"
                  onClick={onAttemptBirdCapture}
                  className="col-span-2 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition cursor-pointer min-h-[44px]"
                >
                  <RotateCw className="w-3.5 h-3.5 shrink-0" />
                  <span>Actualizar Fotografía</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onAttemptBirdCapture}
                  className="col-span-2 bg-tagers-terracotta hover:bg-tagers-terracotta/90 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md transition cursor-pointer min-h-[44px]"
                >
                  <Camera className="w-4 h-4 shrink-0" />
                  <span>Validar / Capturar Pajarito</span>
                </button>
              )}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
};
