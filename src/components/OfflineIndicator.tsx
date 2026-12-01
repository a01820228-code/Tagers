import React from 'react';
import {WifiOff} from 'lucide-react';
import {useOnlineStatus} from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-stone-900 text-tagers-mustard px-3 py-1.5 text-[11px] font-semibold flex items-center justify-center gap-1.5 border-b border-stone-700 shrink-0 z-30"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Modo sin conexión · Mapa y diario botánico disponibles offline</span>
    </div>
  );
};
