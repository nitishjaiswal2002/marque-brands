import { useCallback, useEffect, useRef, useState } from 'react';
import { SERVICES } from './data.js';
import {
  loadPersistedState, savePersistedState, scrollToSection, buildBriefSummaryText
} from './utils/helpers.js';

import WireframeBar from './components/WireframeBar.jsx';
import DeviceStatusBar from './components/DeviceStatusBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Ecosystem from './components/Ecosystem.jsx';
import RoiModeler from './components/RoiModeler.jsx';
import Sectors from './components/Sectors.jsx';
import Enquiry from './components/Enquiry.jsx';
import FabDock from './components/FabDock.jsx';
import Footer from './components/Footer.jsx';
import MobileInspector from './components/MobileInspector.jsx';
import ServiceModal from './components/ServiceModal.jsx';
import EnquiryModal from './components/EnquiryModal.jsx';
import PolicyModal from './components/PolicyModal.jsx';
import Toast from './components/Toast.jsx';
import './components/Stage.css';

const initial = loadPersistedState();

export default function App() {
  /* Persisted UI state */
  const [viewportMode, setViewportMode] = useState(initial.viewportMode);
  const [pillarFilter, setPillarFilter] = useState(initial.pillarFilter);
  const [audienceFilter, setAudienceFilter] = useState(initial.audienceFilter);
  const [searchQuery, setSearchQuery] = useState(initial.searchQuery);
  const [shortlistedIds, setShortlistedIds] = useState(initial.shortlistedIds);
  const [selectedSectorId, setSelectedSectorId] = useState(initial.selectedSectorId);
  const [roiPillar, setRoiPillar] = useState(initial.roiPillar);
  const [roiBudget, setRoiBudget] = useState(initial.roiBudget);
  const [roiHorizon, setRoiHorizon] = useState(initial.roiHorizon);

  /* Transient UI state */
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState(null);
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [policyKey, setPolicyKey] = useState(null);
  const [desktopNotes, setDesktopNotes] = useState('');
  const [modalNotes, setModalNotes] = useState('');
  const [desktopFeedback, setDesktopFeedback] = useState('');
  const [modalFeedback, setModalFeedback] = useState('');
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    savePersistedState({
      viewportMode, pillarFilter, audienceFilter, searchQuery, shortlistedIds,
      selectedSectorId, roiPillar, roiBudget, roiHorizon
    });
  }, [viewportMode, pillarFilter, audienceFilter, searchQuery, shortlistedIds, selectedSectorId, roiPillar, roiBudget, roiHorizon]);

  useEffect(() => {
    const summary = buildBriefSummaryText(shortlistedIds);
    if (summary) {
      setDesktopNotes(summary);
      setModalNotes(summary);
    }
  }, [shortlistedIds]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setServiceModalOpen(false);
        setEnquiryModalOpen(false);
        setPolicyKey(null);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2800);
  }, []);

  const changeViewportMode = (mode) => {
    setViewportMode(mode);
    if (mode === 'desktop') setDrawerOpen(false);
  };

  const mobileNavigate = (sectionId) => {
    setDrawerOpen(false);
    scrollToSection(sectionId);
  };

  const jumpToPillar = (pillar) => {
    setPillarFilter(pillar);
    scrollToSection('ecosystem-section');
  };

  const resetFilters = () => {
    setPillarFilter('all');
    setAudienceFilter('all');
    setSearchQuery('');
  };

  const toggleShortlist = (id) => {
    if (shortlistedIds.includes(id)) {
      setShortlistedIds(shortlistedIds.filter((x) => x !== id));
      showToast('Removed capability from your Advisory Brief.');
    } else {
      setShortlistedIds([...shortlistedIds, id]);
      showToast('Added capability to your Advisory Brief.');
    }
  };

  const openService = (id) => {
    setActiveServiceId(id);
    setServiceModalOpen(true);
  };

  const openEnquiry = (ids = shortlistedIds) => {
    const brief = buildBriefSummaryText(ids);
    if (brief) setModalNotes(brief);
    setModalFeedback('');
    setEnquiryModalOpen(true);
  };

  const requestProposal = () => {
    let ids = shortlistedIds;
    if (activeServiceId && !ids.includes(activeServiceId)) {
      ids = [...ids, activeServiceId];
      setShortlistedIds(ids);
    }
    setServiceModalOpen(false);
    openEnquiry(ids);
  };

  const openBrief = () => {
    if (shortlistedIds.length === 0) {
      showToast('Your Advisory Brief is empty — add solutions from the Ecosystem.');
      scrollToSection('ecosystem-section');
      return;
    }
    openEnquiry();
  };

  const confirmMessage = (name) => `Mandate logged for ${name}. A Marque Brands Key Account Director will deliver your tailored brief within 24 hours.`;

  const submitDesktop = (name) => {
    setDesktopFeedback(confirmMessage(name));
    showToast(`Advisory request confirmed for ${name}.`);
  };

  const submitModal = (name) => {
    setModalFeedback(confirmMessage(name));
    showToast(`Advisory request confirmed for ${name}.`);
    setTimeout(() => setEnquiryModalOpen(false), 1400);
  };

  const enquire = () => openEnquiry();
  const activeService = SERVICES.find((s) => s.id === activeServiceId);

  return (
    <>
      <WireframeBar viewportMode={viewportMode} onChangeMode={changeViewportMode} />

      <div className={`wireframe-stage${viewportMode === 'mobile' ? ' is-mobile-stage' : ''}`}>
        <div className="mobile-stage-grid">
          <div className="platform-shell">
            <DeviceStatusBar />

            <Header
              briefCount={shortlistedIds.length}
              drawerOpen={drawerOpen}
              onToggleDrawer={() => setDrawerOpen((o) => !o)}
              onMobileNavigate={mobileNavigate}
              onOpenBrief={openBrief}
              onOpenEnquiry={enquire}
            />

            <main>
              <Hero onOpenEnquiry={enquire} />
              <Ecosystem
                pillarFilter={pillarFilter} setPillarFilter={setPillarFilter}
                audienceFilter={audienceFilter} setAudienceFilter={setAudienceFilter}
                searchQuery={searchQuery} setSearchQuery={setSearchQuery}
                shortlistedIds={shortlistedIds}
                onToggleShortlist={toggleShortlist}
                onOpenService={openService}
                onReset={resetFilters}
                onOpenEnquiry={enquire}
              />
              <RoiModeler
                roiPillar={roiPillar} setRoiPillar={setRoiPillar}
                roiBudget={roiBudget} setRoiBudget={setRoiBudget}
                roiHorizon={roiHorizon} setRoiHorizon={setRoiHorizon}
              />
              <Sectors selectedSectorId={selectedSectorId} onSelectSector={setSelectedSectorId} onOpenEnquiry={enquire} />
              <Enquiry notes={desktopNotes} onNotesChange={setDesktopNotes} feedback={desktopFeedback} onSubmit={submitDesktop} />
            </main>

            <FabDock onOpenEnquiry={enquire} />
            <Footer onJumpToPillar={jumpToPillar} onOpenPolicy={setPolicyKey} onSocial={(h) => showToast(`Channel preview: ${h}`)} />
          </div>

          <MobileInspector onToggleDrawer={() => setDrawerOpen((o) => !o)} onOpenEnquiry={enquire} />
        </div>
      </div>

      <ServiceModal
        service={activeService}
        open={serviceModalOpen}
        inBrief={!!activeService && shortlistedIds.includes(activeService.id)}
        onClose={() => setServiceModalOpen(false)}
        onToggleBrief={() => activeService && toggleShortlist(activeService.id)}
        onRequestProposal={requestProposal}
      />
      <EnquiryModal
        open={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        notes={modalNotes}
        onNotesChange={setModalNotes}
        feedback={modalFeedback}
        onSubmit={submitModal}
      />
      <PolicyModal policyKey={policyKey} onClose={() => setPolicyKey(null)} />
      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
