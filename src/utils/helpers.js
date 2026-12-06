import { SERVICES } from '../data.js';

export const STORAGE_KEY = 'marque-brands-state';

export const ROI_PROFILES = {
  integrated: { label: 'Integrated Stack', yieldBase: 2.3, cacDrop: 34, paybackBase: 11, curve: 1.32 },
  expansion: { label: 'Franchise Rollout', yieldBase: 1.9, cacDrop: 22, paybackBase: 14, curve: 1.18 },
  digital: { label: 'Cloud & Automation', yieldBase: 2.0, cacDrop: 28, paybackBase: 12, curve: 1.24 },
  growth: { label: 'Performance Engine', yieldBase: 2.1, cacDrop: 38, paybackBase: 9, curve: 1.26 }
};

export const DEFAULT_STATE = {
  viewportMode: 'desktop',
  pillarFilter: 'all',
  audienceFilter: 'all',
  searchQuery: '',
  shortlistedIds: [],
  selectedSectorId: 'retail',
  roiPillar: 'integrated',
  roiBudget: 60,
  roiHorizon: 24
};

export function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const saved = JSON.parse(raw);
    const s = { ...DEFAULT_STATE };
    if (saved.viewportMode === 'desktop' || saved.viewportMode === 'mobile') s.viewportMode = saved.viewportMode;
    if (typeof saved.pillarFilter === 'string') s.pillarFilter = saved.pillarFilter;
    if (typeof saved.audienceFilter === 'string') s.audienceFilter = saved.audienceFilter;
    if (typeof saved.searchQuery === 'string') s.searchQuery = saved.searchQuery;
    if (Array.isArray(saved.shortlistedIds)) s.shortlistedIds = saved.shortlistedIds;
    if (typeof saved.selectedSectorId === 'string') s.selectedSectorId = saved.selectedSectorId;
    if (typeof saved.roiPillar === 'string') s.roiPillar = saved.roiPillar;
    if (typeof saved.roiBudget === 'number') s.roiBudget = saved.roiBudget;
    if (typeof saved.roiHorizon === 'number') s.roiHorizon = saved.roiHorizon;
    return s;
  } catch {
    return DEFAULT_STATE;
  }
}

export function savePersistedState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable */
  }
}

export function getCssToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function titlesFor(ids) {
  return ids.map((id) => SERVICES.find((s) => s.id === id)?.title).filter(Boolean);
}

export function buildBriefSummaryText(ids) {
  if (ids.length === 0) return '';
  return `Interested in bundling: ${titlesFor(ids).join(', ')}.`;
}
