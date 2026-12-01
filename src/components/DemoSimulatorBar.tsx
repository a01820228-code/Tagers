import React from 'react';
import {SlidersHorizontal, Zap} from 'lucide-react';
import {HotspotId} from '../types/tagers';

interface DemoSimulatorBarProps {
  onSimulateQr: (targetId: HotspotId) => void;
  onCheatCompleteAll: () => void;
}

export const DemoSimulatorBar: React.FC<DemoSimulatorBarProps> = ({
  onSimulateQr,
  onCheatCompleteAll,
}) => {
  return (
    <aside
      data-purpose="demo-controller"
      className="w-full px-3 py-2 bg-stone-800 border-t border-stone-700 flex items-center justify-between text-white text-xs select-none shrink-0 gap-2"
    >
      <div className="flex items-center gap-1.5 font-bold text-[11px] text-tagers-mustard whitespace-nowrap">
        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
        <span>Simulador:</span>
      </div>

      <div className="flex items-center gap-1.5">
        <label htmlFor="quick-qr-select" className="text-[10px] text-stone-400">
          QR:
        </label>
        <select
          id="quick-qr-select"
          defaultValue=""
          onChange={(e) => {
            const val = Number(e.target.value);
            if (val >= 1 && val <= 7) {
              onSimulateQr(val as HotspotId);
            }
            e.target.value = '';
          }}
          className="bg-stone-900 text-white text-[11px] font-semibold py-1 px-2 rounded-lg border border-stone-700 focus:outline-none focus:ring-1 focus:ring-tagers-mustard cursor-pointer"
        >
          <option value="">Escanear #</option>
          <option value="1">#1 Luppi</option>
          <option value="2">#2 Uppi</option>
          <option value="3">#3 Fluff</option>
          <option value="4">#4 Piku</option>
          <option value="5">#5 Noki</option>
          <option value="6">#6 Bipli</option>
          <option value="7">#7 Pop-Up</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onCheatCompleteAll}
        title="Autocompletar los 6 para probar el Cupón 15%"
        className="bg-tagers-mustard hover:bg-yellow-400 text-tagers-darkplum font-bold px-2.5 py-1 rounded-lg text-[10px] transition flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Zap className="w-3 h-3 fill-current shrink-0" />
        <span>Completar 6/6</span>
      </button>
    </aside>
  );
};
