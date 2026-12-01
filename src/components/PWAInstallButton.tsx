import React, {useState} from 'react';
import {Download, Share, PlusSquare, X} from 'lucide-react';
import {usePWAInstall} from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const {canInstall, canPromptNatively, isIOS, promptInstall} = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (!canInstall) return null;

  const handleClick = async () => {
    if (canPromptNatively) {
      await promptInstall();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="hover:text-tagers-mustard transition flex items-center gap-1 bg-black/25 px-2 py-0.5 rounded-full text-[10px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
        title="Instalar App TAGERS"
      >
        <Download className="w-2.5 h-2.5 shrink-0" />
        <span>Instalar</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <div
            className="bg-white text-stone-900 rounded-3xl p-5 max-w-xs w-full shadow-2xl border border-stone-200 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="absolute top-3.5 right-3.5 w-7 h-7 rounded-full bg-stone-100 text-stone-500 hover:text-stone-800 flex items-center justify-center cursor-pointer"
              aria-label="Cerrar instrucciones de instalación"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <h3 className="font-serif text-base font-bold text-stone-900 mb-1">
              Instalar TAGERS en iOS
            </h3>
            <p className="text-[11px] text-stone-500 mb-3">
              Lleva el mapa del parque en tu pantalla de inicio sin conexión.
            </p>
            <ol className="space-y-2.5 text-xs text-stone-700">
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-tagers-cream text-tagers-plum flex items-center justify-center shrink-0">
                  <Share className="w-3.5 h-3.5" />
                </span>
                <span>
                  1. Toca el botón <strong>Compartir</strong> en Safari.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-lg bg-tagers-cream text-tagers-plum flex items-center justify-center shrink-0">
                  <PlusSquare className="w-3.5 h-3.5" />
                </span>
                <span>
                  2. Selecciona <strong>Agregar a inicio</strong>.
                </span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
};
