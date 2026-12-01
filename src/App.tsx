import {useState, useCallback, useEffect, useRef} from 'react';
import {MapPin, Feather, Coffee, Tag} from 'lucide-react';
import {AppMetrics, Bird, HotspotId, TabId} from './types/tagers';
import {INITIAL_BIRDS} from './data/tagersData';
import {Header} from './components/Header';
import {OfflineIndicator} from './components/OfflineIndicator';
import {MapScreen} from './components/MapScreen';
import {AdventureScreen} from './components/AdventureScreen';
import {PopupScreen} from './components/PopupScreen';
import {RewardsScreen} from './components/RewardsScreen';
import {
  AdminBIModal,
  CameraModal,
  OnboardingModal,
  RegisteredSuccessModal,
  RequireRegistrationModal,
  SuccessModal,
} from './components/Modals';
import {DemoSimulatorBar} from './components/DemoSimulatorBar';

const PROGRESS_STORAGE_KEY = 'tagers_cdmx_progress_v1';

interface StoredProgress {
  discoveredIds: number[];
  userPoints: number;
  popupCheckedIn: boolean;
  userIsRewardsMember: boolean;
}

function loadStoredProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      return {
        discoveredIds: [],
        userPoints: 0,
        popupCheckedIn: false,
        userIsRewardsMember: false,
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    const discoveredIds = Array.isArray(parsed.discoveredIds)
      ? parsed.discoveredIds.filter(
          (id): id is number => Number.isInteger(id) && id >= 1 && id <= 6,
        )
      : [];
    const userPoints =
      typeof parsed.userPoints === 'number' &&
      Number.isFinite(parsed.userPoints) &&
      parsed.userPoints >= 0
        ? parsed.userPoints
        : 0;
    return {
      discoveredIds,
      userPoints,
      popupCheckedIn: Boolean(parsed.popupCheckedIn),
      userIsRewardsMember: Boolean(parsed.userIsRewardsMember),
    };
  } catch {
    return {
      discoveredIds: [],
      userPoints: 0,
      popupCheckedIn: false,
      userIsRewardsMember: false,
    };
  }
}

export default function App() {
  const initialProgressRef = useRef<StoredProgress | null>(null);
  if (initialProgressRef.current === null) {
    initialProgressRef.current = loadStoredProgress();
  }
  const initialProgress = initialProgressRef.current;

  const [activeTab, setActiveTab] = useState<TabId>('tab-map');
  const [birds, setBirds] = useState<Bird[]>(() =>
    INITIAL_BIRDS.map((b) =>
      initialProgress.discoveredIds.includes(b.id)
        ? {...b, discovered: true, photoUrl: 'simulated_photo'}
        : {...b},
    ),
  );
  const [isPopupOpen, setIsPopupOpen] = useState(true);
  const [userIsRewardsMember, setUserIsRewardsMember] = useState(
    initialProgress.userIsRewardsMember,
  );
  const [userPoints, setUserPoints] = useState(initialProgress.userPoints);
  const [selectedHotspotId, setSelectedHotspotId] = useState<HotspotId | null>(null);
  const [isMapZoomed, setIsMapZoomed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [district, setDistrict] = useState('Parque Tlacoquemécatl — Del Valle');
  const [popupCheckedIn, setPopupCheckedIn] = useState(initialProgress.popupCheckedIn);

  const [metrics, setMetrics] = useState<AppMetrics>({
    qrScans: 1428,
    uniqueUsers: 342,
    popupVisits: 189,
    completionRate: '38.4%',
  });

  // Modals
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showRequireReg, setShowRequireReg] = useState(false);
  const [requireRegMsg, setRequireRegMsg] = useState(
    'Regístrate en TAGERS Rewards primero para escanear pajaritos y acumular recompensas en el parque.',
  );
  const [showRegisteredSuccess, setShowRegisteredSuccess] = useState(false);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successBirdName, setSuccessBirdName] = useState('Bipli');
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Non-blocking toast banner
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const hasProcessedQrParamsRef = useRef(false);

  const triggerToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((current) => (current === msg ? null : current));
    }, 3200);
  }, []);

  // Persist progress in localStorage across QR scans and reloads
  useEffect(() => {
    try {
      const payload: StoredProgress = {
        discoveredIds: birds.filter((b) => b.discovered).map((b) => b.id),
        userPoints,
        popupCheckedIn,
        userIsRewardsMember,
      };
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private mode restrictions
    }
  }, [birds, userPoints, popupCheckedIn, userIsRewardsMember]);

  // Process physical QR URL query parameters (?pajaro=1..6 or ?popup=1) on load
  useEffect(() => {
    if (hasProcessedQrParamsRef.current) return;
    hasProcessedQrParamsRef.current = true;

    const url = new URL(window.location.href);
    const pajaroParam = url.searchParams.get('pajaro');
    const popupParam = url.searchParams.get('popup');

    if (!pajaroParam && !popupParam) return;

    const stored = initialProgressRef.current ?? loadStoredProgress();
    let handled = false;

    if (pajaroParam && /^[1-6]$/.test(pajaroParam.trim())) {
      const birdId = Number(pajaroParam.trim()) as Bird['id'];
      const target = INITIAL_BIRDS.find((b) => b.id === birdId);
      if (target) {
        handled = true;
        const alreadyDiscovered = stored.discoveredIds.includes(birdId);

        setActiveTab('tab-map');
        setSelectedHotspotId(birdId);
        setIsMapZoomed(true);

        if (!alreadyDiscovered) {
          setBirds((prev) =>
            prev.map((b) =>
              b.id === birdId
                ? {...b, discovered: true, photoUrl: b.photoUrl || 'simulated_photo'}
                : b,
            ),
          );
          setUserPoints((p) => p + 30);
          setMetrics((m) => ({...m, qrScans: m.qrScans + 1}));
          setSheetOpen(false);
          setSuccessBirdName(target.name);
          setShowSuccessModal(true);
        } else {
          setSheetOpen(true);
          triggerToast(`¡Ya habías encontrado a ${target.name} (#${birdId})!`);
        }
      }
    }

    if (popupParam && (popupParam.trim() === '1' || popupParam.trim().toLowerCase() === 'true')) {
      handled = true;
      setActiveTab('tab-popup');
      setSheetOpen(false);

      if (!stored.popupCheckedIn) {
        setPopupCheckedIn(true);
        setUserPoints((p) => p + 100);
        setMetrics((m) => ({...m, popupVisits: m.popupVisits + 1}));
        triggerToast('¡Visita a Pop-Up TAGERS registrada! +100 pts');
      } else {
        triggerToast('¡Ya has registrado tu visita a la Pop-Up hoy!');
      }
    }

    if (handled || url.searchParams.has('pajaro') || url.searchParams.has('popup')) {
      url.searchParams.delete('pajaro');
      url.searchParams.delete('popup');
      const cleanUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  }, [triggerToast]);

  const switchTab = useCallback((tabId: TabId) => {
    setActiveTab(tabId);
    setSheetOpen(false);
  }, []);

  const selectHotspot = useCallback((id: HotspotId) => {
    setSelectedHotspotId(id);
    setIsMapZoomed(true);
    setSheetOpen(true);
  }, []);

  const resetMapZoom = useCallback(() => {
    setIsMapZoomed(false);
    setSheetOpen(false);
  }, []);

  const focusCurrentParcel = useCallback(() => {
    const targetId: HotspotId = selectedHotspotId || 1;
    selectHotspot(targetId);
  }, [selectedHotspotId, selectHotspot]);

  const openClosestBird = useCallback(() => {
    const undiscovered = birds.find((b) => !b.discovered);
    if (undiscovered) {
      selectHotspot(undiscovered.id);
    } else {
      selectHotspot(7);
    }
  }, [birds, selectHotspot]);

  const openRequireRegistration = useCallback((msg?: string) => {
    if (msg) setRequireRegMsg(msg);
    setShowRequireReg(true);
  }, []);

  const handleUserPillClick = useCallback(() => {
    if (!userIsRewardsMember) {
      openRequireRegistration(
        'Regístrate en TAGERS Rewards primero para escanear pajaritos y acumular recompensas.',
      );
    } else {
      switchTab('tab-rewards');
    }
  }, [userIsRewardsMember, openRequireRegistration, switchTab]);

  const handleCloseRegisteredSuccess = useCallback(() => {
    setShowRegisteredSuccess(false);
    setUserIsRewardsMember(true);
  }, []);

  const handleAttemptBirdCapture = useCallback(() => {
    if (!userIsRewardsMember) {
      openRequireRegistration(
        'Regístrate en TAGERS Rewards primero para escanear pajaritos y acumular recompensas.',
      );
      return;
    }
    if (!selectedHotspotId || selectedHotspotId === 7) return;
    setShowCameraModal(true);
  }, [userIsRewardsMember, selectedHotspotId, openRequireRegistration]);

  const handleSearchBirdFromList = useCallback(
    (birdId: HotspotId) => {
      switchTab('tab-map');
      selectHotspot(birdId);
      if (!userIsRewardsMember) {
        openRequireRegistration(
          'Regístrate en TAGERS Rewards primero para escanear pajaritos y acumular recompensas.',
        );
      }
    },
    [switchTab, selectHotspot, userIsRewardsMember, openRequireRegistration],
  );

  const handleConfirmDiscovery = useCallback(
    (photoUrl: string) => {
      if (!selectedHotspotId || selectedHotspotId === 7) return;
      const target = birds.find((b) => b.id === selectedHotspotId);
      if (!target) return;

      const wasDiscovered = target.discovered;
      setBirds((prev) =>
        prev.map((b) =>
          b.id === selectedHotspotId ? {...b, discovered: true, photoUrl} : b,
        ),
      );

      if (!wasDiscovered) {
        setUserPoints((p) => p + 30);
        setMetrics((m) => ({...m, qrScans: m.qrScans + 1}));
      }

      setShowCameraModal(false);
      setSheetOpen(false);
      setSuccessBirdName(target.name);
      setShowSuccessModal(true);
    },
    [selectedHotspotId, birds],
  );

  const handleCheckInPopup = useCallback(() => {
    if (!userIsRewardsMember) {
      openRequireRegistration(
        'Regístrate en TAGERS Rewards primero para registrar tu visita y acumular los 100 puntos.',
      );
      return;
    }
    if (popupCheckedIn) {
      triggerToast('¡Ya has registrado tu visita a la Pop-Up hoy!');
      return;
    }
    setPopupCheckedIn(true);
    setUserPoints((p) => p + 100);
    setMetrics((m) => ({...m, popupVisits: m.popupVisits + 1}));
    triggerToast('¡Visita a Pop-Up TAGERS registrada! +100 pts');
  }, [userIsRewardsMember, popupCheckedIn, openRequireRegistration, triggerToast]);

  const handleSimulateQr = useCallback(
    (targetId: HotspotId) => {
      if (!userIsRewardsMember) {
        openRequireRegistration(
          'Regístrate en TAGERS Rewards primero para escanear pajaritos y acumular recompensas.',
        );
        return;
      }
      setActiveTab('tab-map');
      setSelectedHotspotId(targetId);
      setIsMapZoomed(true);
      setSheetOpen(true);
      if (targetId >= 1 && targetId <= 6) {
        setShowCameraModal(true);
      }
    },
    [userIsRewardsMember, openRequireRegistration],
  );

  const handleCheatCompleteAll = useCallback(() => {
    setUserIsRewardsMember(true);
    setBirds((prev) =>
      prev.map((b) => ({
        ...b,
        discovered: true,
        photoUrl: b.photoUrl || 'simulated_photo',
      })),
    );
    setUserPoints(180 + (popupCheckedIn ? 100 : 0));
    setSheetOpen(false);
    setActiveTab('tab-rewards');
    triggerToast('¡Colección 6/6 completada! Cupón 15% OFF desbloqueado.');
  }, [popupCheckedIn, triggerToast]);

  const handleResetDemoData = useCallback(() => {
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setBirds(INITIAL_BIRDS.map((b) => ({...b})));
    setUserIsRewardsMember(false);
    setUserPoints(0);
    setPopupCheckedIn(false);
    setSelectedHotspotId(null);
    setIsMapZoomed(false);
    setSheetOpen(false);
    setShowAdminModal(false);
    setActiveTab('tab-map');
    triggerToast('Datos de prueba reiniciados.');
  }, [triggerToast]);

  const foundCount = birds.filter((b) => b.discovered).length;
  const activeBirdForCamera =
    selectedHotspotId && selectedHotspotId !== 7
      ? birds.find((b) => b.id === selectedHotspotId) || null
      : null;

  return (
    <div className="min-h-[100dvh] w-full bg-[#FAF4EE]">
      {/* Responsive Mobile-First App Shell (full screen on mobile, centered column on desktop) */}
      <div
        id="device-container"
        className={`relative w-full max-w-[430px] mx-auto bg-tagers-cream md:shadow-sm flex flex-col ${
          activeTab === 'tab-map' ? 'h-[100dvh] overflow-hidden' : 'min-h-[100dvh]'
        }`}
      >
        <Header
          district={district}
          userIsRewardsMember={userIsRewardsMember}
          userPoints={userPoints}
          onLogoClick={() => switchTab('tab-map')}
          onOpenAdmin={() => setShowAdminModal(true)}
          onOpenGuide={() => setShowOnboarding(true)}
          onUserPillClick={handleUserPillClick}
        />

        <OfflineIndicator />

        {/* Non-blocking Toast Banner */}
        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-28 inset-x-4 max-w-[398px] mx-auto z-50 bg-stone-900/95 text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl border border-tagers-mustard/40 text-center animate-pop pointer-events-none"
          >
            {toastMsg}
          </div>
        )}

        {/* Main Content Viewport */}
        <main
          className={`flex-1 relative bg-tagers-cream flex flex-col ${
            activeTab === 'tab-map' ? 'min-h-0 overflow-hidden' : ''
          }`}
        >
          {activeTab === 'tab-map' && (
            <MapScreen
              birds={birds}
              isPopupOpen={isPopupOpen}
              isMapZoomed={isMapZoomed}
              selectedHotspotId={selectedHotspotId}
              sheetOpen={sheetOpen}
              onTogglePopupState={() => setIsPopupOpen((prev) => !prev)}
              onSelectHotspot={selectHotspot}
              onFocusCurrentParcel={focusCurrentParcel}
              onResetMapZoom={resetMapZoom}
              onCloseSheet={() => setSheetOpen(false)}
              onOpenClosestBird={openClosestBird}
              onAttemptBirdCapture={handleAttemptBirdCapture}
              onNavigateToPopupTab={() => switchTab('tab-popup')}
            />
          )}

          {activeTab === 'tab-adventure' && (
            <AdventureScreen
              birds={birds}
              userPoints={userPoints}
              onSelectBirdFromMiniRow={(id) => {
                switchTab('tab-map');
                selectHotspot(id);
              }}
              onSearchBirdFromList={handleSearchBirdFromList}
            />
          )}

          {activeTab === 'tab-popup' && (
            <PopupScreen
              isPopupOpen={isPopupOpen}
              popupCheckedIn={popupCheckedIn}
              onTogglePopupState={() => setIsPopupOpen((prev) => !prev)}
              onCheckInPopup={handleCheckInPopup}
            />
          )}

          {activeTab === 'tab-rewards' && (
            <RewardsScreen
              foundCount={foundCount}
              onSaveToWallet={() => setShowRegisteredSuccess(true)}
            />
          )}
        </main>

        {/* Bottom Navigation Bar */}
        <nav className="bg-white border-t border-stone-200 px-3 py-2 flex items-center justify-around shrink-0 sticky bottom-0 z-30 shadow-lg">
          <button
            id="nav-tab-map"
            type="button"
            onClick={() => switchTab('tab-map')}
            className={`nav-button flex-1 flex flex-col items-center justify-center gap-1 transition cursor-pointer min-h-[44px] whitespace-nowrap ${
              activeTab === 'tab-map'
                ? 'text-tagers-plum font-bold'
                : 'text-stone-400 hover:text-tagers-plum'
            }`}
          >
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="text-[10px]">Mapa</span>
          </button>

          <button
            id="nav-tab-adventure"
            type="button"
            onClick={() => switchTab('tab-adventure')}
            className={`nav-button flex-1 flex flex-col items-center justify-center gap-1 transition cursor-pointer min-h-[44px] whitespace-nowrap ${
              activeTab === 'tab-adventure'
                ? 'text-tagers-plum font-bold'
                : 'text-stone-400 hover:text-tagers-plum'
            }`}
          >
            <Feather className="w-4 h-4 shrink-0" />
            <span className="text-[10px]">Mi Aventura</span>
          </button>

          <button
            id="nav-tab-popup"
            type="button"
            onClick={() => switchTab('tab-popup')}
            className={`nav-button flex-1 flex flex-col items-center justify-center gap-1 transition cursor-pointer min-h-[44px] whitespace-nowrap ${
              activeTab === 'tab-popup'
                ? 'text-tagers-plum font-bold'
                : 'text-stone-400 hover:text-tagers-plum'
            }`}
          >
            <Coffee className="w-4 h-4 shrink-0" />
            <span className="text-[10px]">La Pop-Up</span>
          </button>

          <button
            id="nav-tab-rewards"
            type="button"
            onClick={() => switchTab('tab-rewards')}
            className={`nav-button flex-1 flex flex-col items-center justify-center gap-1 transition relative cursor-pointer min-h-[44px] whitespace-nowrap ${
              activeTab === 'tab-rewards'
                ? 'text-tagers-plum font-bold'
                : 'text-stone-400 hover:text-tagers-plum'
            }`}
          >
            {foundCount >= 6 && (
              <span
                id="nav-rewards-badge"
                className="absolute top-1 right-5 w-2 h-2 rounded-full bg-tagers-terracotta"
              />
            )}
            <Tag className="w-4 h-4 shrink-0" />
            <span className="text-[10px]">Recompensas</span>
          </button>
        </nav>

        {/* Modals */}
        <RegisteredSuccessModal
          open={showRegisteredSuccess}
          onClose={handleCloseRegisteredSuccess}
        />

        <RequireRegistrationModal
          open={showRequireReg}
          message={requireRegMsg}
          onStartRegistration={() => {
            setShowRequireReg(false);
            setShowRegisteredSuccess(true);
          }}
          onClose={() => setShowRequireReg(false)}
        />

        <OnboardingModal
          open={showOnboarding}
          district={district}
          onDismiss={() => setShowOnboarding(false)}
          onLinkRewards={() => setShowRegisteredSuccess(true)}
        />

        <CameraModal
          open={showCameraModal}
          bird={activeBirdForCamera}
          onClose={() => setShowCameraModal(false)}
          onConfirmDiscovery={handleConfirmDiscovery}
        />

        <SuccessModal
          open={showSuccessModal}
          birdName={successBirdName}
          foundCount={foundCount}
          onClose={() => setShowSuccessModal(false)}
        />

        <AdminBIModal
          open={showAdminModal}
          district={district}
          isPopupOpen={isPopupOpen}
          metrics={metrics}
          onClose={() => setShowAdminModal(false)}
          onChangeDistrict={(newDistrict) => setDistrict(newDistrict)}
          onTogglePopupState={() => setIsPopupOpen((prev) => !prev)}
          onResetDemoData={handleResetDemoData}
        />
        {/* Integrated Demo Simulator Toolbar */}
        <DemoSimulatorBar
          onSimulateQr={handleSimulateQr}
          onCheatCompleteAll={handleCheatCompleteAll}
        />
      </div>
    </div>
  );
}
