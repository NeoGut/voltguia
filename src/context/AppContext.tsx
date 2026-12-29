import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDefaultColorsFor } from '../data/electrical';
import { SEED_PROFILES, SEED_PROJECTS } from '../data/seedData';
import type {
  ColorProfile,
  Language,
  NavTab,
  PhaseColorMap,
  ProjectRecord,
  Standard,
  SystemId,
  ThemeMode,
} from '../types';
import { readStorage, writeStorage } from '../utils/storage';

interface PersistedSettings {
  lang: Language;
  theme: ThemeMode;
  standard: Standard;
  systemId: SystemId;
  activeProfileId: string | null;
}

const SETTINGS_KEY = 'voltguia_settings_v1';
const PROFILES_KEY = 'voltguia_profiles_v1';
const PROJECTS_KEY = 'voltguia_projects_v1';

const DEFAULT_SETTINGS: PersistedSettings = {
  lang: 'es',
  theme: 'dark',
  standard: 'NEC',
  systemId: '3ph_120_208',
  activeProfileId: null,
};

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  standard: Standard;
  setStandard: (std: Standard) => void;
  systemId: SystemId;
  setSystemId: (sys: SystemId) => void;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  profiles: ColorProfile[];
  activeProfileId: string | null;
  activeProfile: ColorProfile | null;
  activeColors: PhaseColorMap;
  setActiveProfileId: (id: string | null) => void;
  saveProfile: (profile: ColorProfile) => void;
  deleteProfile: (id: string) => void;
  projects: ProjectRecord[];
  setProjects: React.Dispatch<React.SetStateAction<ProjectRecord[]>>;
  isOnline: boolean;
  swReady: boolean;
  showSafetyModal: boolean;
  setShowSafetyModal: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialSettings = useMemo(
    () => readStorage<PersistedSettings>(SETTINGS_KEY, DEFAULT_SETTINGS),
    []
  );

  const [lang, setLang] = useState<Language>(initialSettings.lang);
  const [theme, setTheme] = useState<ThemeMode>(initialSettings.theme);
  const [standard, setStandard] = useState<Standard>(initialSettings.standard);
  const [systemId, setSystemId] = useState<SystemId>(initialSettings.systemId);
  const [activeProfileId, setActiveProfileId] = useState<string | null>(
    initialSettings.activeProfileId
  );
  const [activeTab, setActiveTab] = useState<NavTab>('phases');
  const [profiles, setProfiles] = useState<ColorProfile[]>(() =>
    readStorage<ColorProfile[]>(PROFILES_KEY, SEED_PROFILES)
  );
  const [projects, setProjects] = useState<ProjectRecord[]>(() =>
    readStorage<ProjectRecord[]>(PROJECTS_KEY, SEED_PROJECTS)
  );
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [swReady, setSwReady] = useState<boolean>(false);
  const [showSafetyModal, setShowSafetyModal] = useState<boolean>(false);

  // Sync HTML root theme & language
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('light', theme === 'light');
    root.classList.toggle('dark', theme === 'dark');
    root.lang = lang;
  }, [theme, lang]);

  // Persist settings
  useEffect(() => {
    writeStorage<PersistedSettings>(SETTINGS_KEY, {
      lang,
      theme,
      standard,
      systemId,
      activeProfileId,
    });
  }, [lang, theme, standard, systemId, activeProfileId]);

  useEffect(() => {
    writeStorage(PROFILES_KEY, profiles);
  }, [profiles]);

  useEffect(() => {
    writeStorage(PROJECTS_KEY, projects);
  }, [projects]);

  // Track connectivity and SW readiness
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(() => setSwReady(true))
        .catch(() => setSwReady(false));
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const activeProfile = useMemo(() => {
    if (!activeProfileId) return null;
    return profiles.find((p) => p.id === activeProfileId) ?? null;
  }, [activeProfileId, profiles]);

  const activeColors = useMemo<PhaseColorMap>(() => {
    if (activeProfile && activeProfile.systemId === systemId) {
      return activeProfile.colors;
    }
    return getDefaultColorsFor(systemId, standard);
  }, [activeProfile, systemId, standard]);

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const saveProfile = (profile: ColorProfile) => {
    setProfiles((prev) => {
      const idx = prev.findIndex((p) => p.id === profile.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = profile;
        return next;
      }
      return [profile, ...prev];
    });
    setSystemId(profile.systemId);
    setStandard(profile.standard);
    setActiveProfileId(profile.id);
  };

  const deleteProfile = (id: string) => {
    setProfiles((prev) => prev.filter((p) => p.id !== id));
    if (activeProfileId === id) {
      setActiveProfileId(null);
    }
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        toggleTheme,
        standard,
        setStandard,
        systemId,
        setSystemId,
        activeTab,
        setActiveTab,
        profiles,
        activeProfileId,
        activeProfile,
        activeColors,
        setActiveProfileId,
        saveProfile,
        deleteProfile,
        projects,
        setProjects,
        isOnline,
        swReady,
        showSafetyModal,
        setShowSafetyModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
