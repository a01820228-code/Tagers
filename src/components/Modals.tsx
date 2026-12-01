import React, {useRef, useState, useEffect} from 'react';
import {
  X,
  Star,
  CheckCircle2,
  Lock,
  CreditCard,
  Map as MapIcon,
  Gift,
  Camera,
  Zap,
  FolderOpen,
  Check,
  TrendingUp,
} from 'lucide-react';
import {AppMetrics, Bird} from '../types/tagers';
import {CDMX_DISTRICTS} from '../data/tagersData';
import {BirdMark} from './BirdMark';

interface RegisteredSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export const RegisteredSuccessModal: React.FC<RegisteredSuccessModalProps> = ({
  open,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      id="modal-registered-success"
      className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-50 flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[32px] p-6 max-w-sm w-full text-center shadow-2xl border border-tagers-olive/30 relative overflow-hidden animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar confirmación de registro"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-700 flex items-center justify-center transition shadow-xs z-10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-tagers-olive to-tagers-mustard text-white flex items-center justify-center shadow-md mb-3 border-2 border-white">
          <Star className="w-7 h-7 fill-current" />
        </div>

        <span className="px-3 py-1 rounded-full bg-tagers-olive/15 text-tagers-olive text-[10px] font-extrabold uppercase tracking-widest inline-block mb-1">
          Membresía Activada
        </span>
        <h2 className="font-serif text-xl font-bold text-stone-900 leading-snug">
          ¡Te has registrado en la app de TAGERS!
        </h2>
        <p className="text-xs text-stone-600 mt-2 leading-relaxed">
          Bienvenido a la comunidad <strong>TAGERS Member</strong>. Ya puedes escanear códigos QR
          de los pajaritos, desbloquear actividades y acumular recompensas.
        </p>

        <div className="mt-4 p-3 bg-tagers-cream/70 rounded-2xl border border-stone-200/60 text-left space-y-2">
          <div className="flex items-center gap-2.5 text-xs text-stone-800 font-semibold">
            <span className="w-6 h-6 rounded-full bg-tagers-olive/20 text-tagers-olive flex items-center justify-center text-[10px] shrink-0 font-bold">
              ✓
            </span>
            <span>Escaneo de QR y pajaritos activo</span>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-stone-800 font-semibold">
            <span className="w-6 h-6 rounded-full bg-tagers-mustard/30 text-tagers-darkplum flex items-center justify-center text-[10px] shrink-0 font-bold">
              ✓
            </span>
            <span>Acumulación de puntos para el cupón 15%</span>
          </div>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-tagers-olive hover:bg-tagers-olive/90 text-white font-bold py-3 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Continuar Explorando</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface RequireRegistrationModalProps {
  open: boolean;
  message: string;
  onStartRegistration: () => void;
  onClose: () => void;
}

export const RequireRegistrationModal: React.FC<RequireRegistrationModalProps> = ({
  open,
  message,
  onStartRegistration,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      id="modal-require-registration"
      className="fixed inset-0 bg-stone-950/80 backdrop-blur-md z-50 flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[32px] p-6 max-w-sm w-full text-center shadow-2xl border border-tagers-mustard/40 relative overflow-hidden animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar alerta de registro"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-700 flex items-center justify-center transition shadow-xs z-10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 mx-auto rounded-2xl bg-tagers-mustard/20 text-tagers-terracotta flex items-center justify-center shadow-inner mb-3">
          <Lock className="w-7 h-7" />
        </div>

        <span className="px-3 py-0.5 rounded-full bg-tagers-terracotta/10 text-tagers-terracotta text-[10px] font-bold uppercase tracking-wider inline-block mb-1">
          Acceso Exclusivo TAGERS Member
        </span>
        <h3 className="font-serif text-lg font-bold text-stone-900 mt-1">Registro Requerido</h3>
        <p id="require-reg-message" className="text-xs text-stone-600 mt-2 leading-relaxed">
          {message}
        </p>

        <div className="mt-4 p-3 bg-tagers-cream rounded-2xl border border-stone-200/70 text-[11px] text-stone-600">
          <p className="font-medium">
            El registro es inmediato y te permite guardar tus hallazgos botánicos y reclamar tu 15%
            OFF.
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={onStartRegistration}
            className="w-full bg-tagers-mustard hover:bg-yellow-400 text-tagers-darkplum font-black py-3 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <CreditCard className="w-4 h-4 shrink-0" />
            <span>Registrarme a TAGERS Member</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-stone-100 hover:bg-stone-200 text-stone-600 font-bold py-2.5 rounded-xl text-xs transition cursor-pointer min-h-[40px]"
          >
            Tal vez después
          </button>
        </div>
      </div>
    </div>
  );
};

interface OnboardingModalProps {
  open: boolean;
  district: string;
  onDismiss: () => void;
  onLinkRewards: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  open,
  district,
  onDismiss,
  onLinkRewards,
}) => {
  if (!open) return null;

  return (
    <div
      id="modal-onboarding"
      className="fixed inset-0 bg-stone-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-5"
      onClick={onDismiss}
    >
      <div
        className="bg-tagers-cream rounded-[36px] p-6 max-w-sm w-full text-center shadow-2xl border border-white/60 relative overflow-hidden animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-20 h-20 mx-auto rounded-3xl bg-tagers-olive/20 text-tagers-plum flex items-center justify-center shadow-inner mb-4">
          <BirdMark className="w-12 h-12 animate-flutter" />
        </div>
        <span className="px-3 py-1 rounded-full bg-tagers-plum/10 text-tagers-plum text-[10px] font-bold uppercase tracking-wider">
          Gincana Botánica Quincenal
        </span>
        <h2 className="font-serif text-2xl font-bold text-stone-900 mt-2 mb-1">
          Pequeños encuentros, grandes recuerdos.
        </h2>
        <p className="text-xs text-stone-600 leading-relaxed mb-4">
          Nuestros 6 pajaritos se han escapado por los senderos del parque. ¿Nos ayudas a
          encontrarlos a través de sus pistas y códigos QR?
        </p>

        <div className="bg-white/80 rounded-2xl p-3 border border-stone-200/60 mb-5 flex items-center justify-around text-xs">
          <div className="text-left">
            <span className="text-[10px] text-stone-400 block uppercase font-bold">
              Estancia actual
            </span>
            <span className="font-bold text-stone-800">{district}</span>
          </div>
          <div className="h-6 w-px bg-stone-200" />
          <div className="text-right">
            <span className="text-[10px] text-stone-400 block uppercase font-bold">
              Tiempo restante
            </span>
            <span className="font-bold text-tagers-terracotta tabular-nums">5 días · 14 hrs</span>
          </div>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={onDismiss}
            className="w-full bg-tagers-plum hover:bg-tagers-darkplum text-white font-bold py-3 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer min-h-[44px]"
          >
            <MapIcon className="w-4 h-4 shrink-0" />
            <span>Comenzar Aventura / Explorar mapa</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onDismiss();
              onLinkRewards();
            }}
            className="w-full bg-white hover:bg-stone-50 text-stone-700 font-bold py-2.5 rounded-xl text-xs border border-stone-200 transition flex items-center justify-center gap-2 cursor-pointer min-h-[42px]"
          >
            <Gift className="w-4 h-4 text-tagers-mustard shrink-0" />
            <span>Vincular con TAGERS Rewards</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface CameraModalProps {
  open: boolean;
  bird: Bird | null;
  onClose: () => void;
  onConfirmDiscovery: (photoUrl: string) => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({
  open,
  bird,
  onClose,
  onConfirmDiscovery,
}) => {
  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setCapturedUrl(null);
    }
  }, [open, bird?.id]);

  if (!open || !bird) return null;

  const triggerPhotoSimulation = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FCF0E6';
    ctx.fillRect(0, 0, 400, 400);

    ctx.fillStyle = '#8F993E';
    ctx.beginPath();
    ctx.arc(200, 420, 240, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = bird.bgColor;
    ctx.beginPath();
    ctx.arc(200, 180, 72, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(225, 165, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1C1917';
    ctx.beginPath();
    ctx.arc(228, 165, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F9B233';
    ctx.beginPath();
    ctx.moveTo(264, 175);
    ctx.lineTo(296, 185);
    ctx.lineTo(264, 195);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px Merriweather, Georgia, serif';
    ctx.fillText(`TAGERS CDMX · ${bird.name}`, 24, 370);

    setCapturedUrl(canvas.toDataURL('image/png'));
  };

  const handleRealImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (typeof e.target?.result === 'string') {
        setCapturedUrl(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      id="modal-camera"
      className="fixed inset-0 bg-stone-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl relative animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar cámara"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 text-stone-500 flex items-center justify-center hover:bg-stone-200 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-4">
          <span className="px-2.5 py-0.5 rounded-full bg-tagers-olive/15 text-tagers-olive text-[10px] font-bold uppercase">
            Lo encontré
          </span>
          <h3 id="camera-modal-title" className="font-serif text-lg font-bold text-stone-900 mt-1">
            Fotografiar a {bird.name}
          </h3>
          <p className="text-[11px] text-stone-500">Toma una foto al pajarito y súbela.</p>
        </div>

        {/* Camera Viewfinder Preview Box */}
        <div
          role="button"
          tabIndex={0}
          onClick={triggerPhotoSimulation}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') triggerPhotoSimulation();
          }}
          className="relative w-full aspect-square bg-stone-900 rounded-2xl overflow-hidden border-2 border-stone-200 flex flex-col items-center justify-center mb-4 group cursor-pointer"
        >
          {capturedUrl ? (
            <img
              id="camera-captured-img"
              src={capturedUrl}
              alt={`Captura de validación de ${bird.name}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div id="camera-preview-empty" className="text-center text-stone-400 p-4">
              <Camera className="w-10 h-10 mx-auto mb-2 text-stone-500" />
              <p className="text-xs font-semibold">Toca aquí para simular captura instantánea</p>
              <p className="text-[10px] text-stone-500 mt-1">O selecciona un archivo fotográfico</p>
            </div>
          )}

          <div className="absolute inset-4 border border-dashed border-white/40 rounded-xl pointer-events-none flex items-center justify-center">
            <div className="text-white/40 text-[10px] font-mono tracking-widest">
              [ VISOR TAGERS ]
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          id="camera-file-input"
          type="file"
          accept="image/*"
          onChange={handleRealImageUpload}
          className="hidden"
        />

        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={triggerPhotoSimulation}
              className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[40px]"
            >
              <Zap className="w-3.5 h-3.5 text-tagers-mustard shrink-0" />
              <span>Simular Foto</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition cursor-pointer min-h-[40px]"
            >
              <FolderOpen className="w-3.5 h-3.5 text-tagers-olive shrink-0" />
              <span>Subir Foto</span>
            </button>
          </div>

          <button
            id="btn-confirm-capture"
            type="button"
            disabled={!capturedUrl}
            onClick={() => capturedUrl && onConfirmDiscovery(capturedUrl)}
            className={
              capturedUrl
                ? 'w-full bg-tagers-terracotta hover:bg-tagers-terracotta/90 text-white font-bold py-3 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-pointer min-h-[44px]'
                : 'w-full bg-stone-300 text-stone-500 font-bold py-3 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-2 cursor-not-allowed min-h-[44px]'
            }
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Registrar Descubrimiento (+30 pts)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface SuccessModalProps {
  open: boolean;
  birdName: string;
  foundCount: number;
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  open,
  birdName,
  foundCount,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      id="modal-success"
      className="fixed inset-0 bg-stone-900/80 backdrop-blur-md z-50 flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl p-6 max-w-xs w-full text-center shadow-2xl border border-tagers-mustard animate-pop relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-16 h-16 rounded-full bg-tagers-olive/20 text-tagers-olive mx-auto flex items-center justify-center mb-3">
          <Check className="w-8 h-8 stroke-[2.5]" />
        </div>
        <span className="text-[10px] font-bold tracking-widest text-tagers-olive uppercase">
          ¡Encuentro Registrado!
        </span>
        <h3 id="success-bird-name" className="font-serif text-xl font-bold text-stone-900 mt-1">
          {birdName}
        </h3>
        <p className="text-xs text-stone-500 mt-1 mb-3">
          Has sumado <strong className="text-tagers-plum font-bold">+30 Puntos Rewards</strong> a tu
          cuenta de viajero botánico.
        </p>

        <div className="p-3 bg-tagers-cream rounded-2xl border border-stone-200 text-xs mb-4">
          <span className="text-stone-500 block text-[10px]">Progreso total:</span>
          <span id="success-progress-summary" className="font-bold text-tagers-plum tabular-nums">
            {foundCount} de 6 pajaritos encontrados
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full bg-tagers-plum hover:bg-tagers-darkplum text-white font-bold py-2.5 rounded-xl text-xs transition cursor-pointer min-h-[42px]"
        >
          Continuar Exploración
        </button>
      </div>
    </div>
  );
};

interface AdminBIModalProps {
  open: boolean;
  district: string;
  isPopupOpen: boolean;
  metrics: AppMetrics;
  onClose: () => void;
  onChangeDistrict: (newDistrict: string) => void;
  onTogglePopupState: () => void;
  onResetDemoData: () => void;
}

export const AdminBIModal: React.FC<AdminBIModalProps> = ({
  open,
  district,
  isPopupOpen,
  metrics,
  onClose,
  onChangeDistrict,
  onTogglePopupState,
  onResetDemoData,
}) => {
  if (!open) return null;

  return (
    <div
      id="modal-admin-bi"
      className="fixed inset-0 bg-stone-950/90 backdrop-blur-md z-50 flex flex-col p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-sm w-full mx-auto my-auto max-h-[92%] flex flex-col shadow-2xl overflow-hidden border border-stone-200 animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 bg-stone-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-tagers-mustard shrink-0" />
            <h3 className="font-serif text-sm font-bold">TAGERS BI & Panel Operativo</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel BI"
            className="text-stone-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto no-scrollbar space-y-4 text-xs">
          {/* District Manager */}
          <div className="bg-stone-50 p-3 rounded-2xl border border-stone-200">
            <label
              htmlFor="bi-district-select"
              className="block text-[10px] font-bold text-stone-500 uppercase mb-1"
            >
              Zona Activa CDMX (Quincenal)
            </label>
            <select
              id="bi-district-select"
              value={district}
              onChange={(e) => onChangeDistrict(e.target.value)}
              className="w-full text-xs font-semibold rounded-xl border border-stone-300 bg-white py-2 px-2.5 focus:outline-none focus:ring-2 focus:ring-tagers-plum"
            >
              {CDMX_DISTRICTS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* Master Pop-Up Status Control */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-tagers-cream/60 border border-stone-200 gap-2">
            <div>
              <div className="font-bold text-stone-800">Estado Maestro Pop-Up</div>
              <div className="text-[10px] text-stone-500">
                Conmuta visuales activo/pasivo y actividades
              </div>
            </div>
            <button
              id="bi-popup-btn"
              type="button"
              onClick={onTogglePopupState}
              className={`px-3 py-1.5 rounded-xl font-bold text-white text-xs shrink-0 whitespace-nowrap cursor-pointer ${
                isPopupOpen ? 'bg-tagers-olive' : 'bg-stone-500'
              }`}
            >
              {isPopupOpen ? 'Abierta (Activo)' : 'Cerrada (Pasivo)'}
            </button>
          </div>

          {/* Key Metrics Tiles */}
          <div>
            <span className="block text-[10px] font-bold text-stone-400 uppercase mb-2">
              Métricas de Estudio de Mercado
            </span>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                <span className="text-[10px] text-stone-500 block">Escaneos QR Totales</span>
                <span
                  id="metric-qr-scans"
                  className="text-base font-bold text-tagers-plum tabular-nums"
                >
                  {metrics.qrScans.toLocaleString('es-MX')}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                <span className="text-[10px] text-stone-500 block">Exploradores Únicos</span>
                <span
                  id="metric-unique-users"
                  className="text-base font-bold text-tagers-plum tabular-nums"
                >
                  {metrics.uniqueUsers.toLocaleString('es-MX')}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                <span className="text-[10px] text-stone-500 block">Tasa de Finalización</span>
                <span
                  id="metric-completion-rate"
                  className="text-base font-bold text-tagers-olive tabular-nums"
                >
                  {metrics.completionRate}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-center">
                <span className="text-[10px] text-stone-500 block">Visitas a Pop-Up</span>
                <span
                  id="metric-popup-visits"
                  className="text-base font-bold text-tagers-terracotta tabular-nums"
                >
                  {metrics.popupVisits.toLocaleString('es-MX')}
                </span>
              </div>
            </div>
          </div>

          {/* Entry Point Bar Chart */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200">
            <span className="block text-[10px] font-bold text-stone-600 mb-2">
              Primer QR Escaneado (Puntos de Entrada al Parque)
            </span>
            <div className="space-y-2 text-[11px]">
              <div>
                <div className="flex justify-between text-[10px] font-semibold text-stone-600 mb-0.5 tabular-nums">
                  <span>Luppi #1 (Sur / Tlacoquemécatl)</span>
                  <span>34%</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-tagers-plum rounded-full" style={{width: '34%'}} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold text-stone-600 mb-0.5 tabular-nums">
                  <span>Piku #4 (Norte / Pilares)</span>
                  <span>26%</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-tagers-mustard rounded-full" style={{width: '26%'}} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-semibold text-stone-600 mb-0.5 tabular-nums">
                  <span>Uppi #2 (Oriente / Adolfo Prieto)</span>
                  <span>21%</span>
                </div>
                <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                  <div className="h-full bg-tagers-olive rounded-full" style={{width: '21%'}} />
                </div>
              </div>
            </div>
          </div>

          {/* Multi-zone Feasibility Index */}
          <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200">
            <span className="block text-[10px] font-bold text-stone-600 mb-1.5">
              Índice de Viabilidad para Sucursal Permanente
            </span>
            <div className="flex items-center justify-between text-[11px] py-1 border-b border-stone-200">
              <span className="font-bold">Parque Tlacoquemécatl — Del Valle</span>
              <span className="font-mono text-tagers-olive font-bold tabular-nums">
                94.2 / 100 ★
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] py-1 border-b border-stone-200">
              <span>Polanco</span>
              <span className="font-mono text-stone-600 tabular-nums">88.7 / 100</span>
            </div>
            <div className="flex items-center justify-between text-[11px] py-1">
              <span>Coyoacán</span>
              <span className="font-mono text-stone-600 tabular-nums">81.0 / 100</span>
            </div>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onResetDemoData}
              className="w-full bg-stone-200 hover:bg-stone-300 text-stone-700 py-2.5 rounded-xl font-bold text-xs transition cursor-pointer"
            >
              Reiniciar Datos de Prueba
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
