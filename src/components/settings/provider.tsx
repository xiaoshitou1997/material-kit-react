import { useMemo, useState, useEffect, useCallback, createElement } from 'react';

import { SettingsContext } from './context';

import type { SettingsState, SettingsContextValue } from './types';

// ----------------------------------------------------------------------

const STORAGE_KEY = 'app-settings';

const defaultSettings: SettingsState = {
  mode: 'light',
  primaryColor: 'default',
  navLayout: 'vertical',
  compact: false,
};

type Props = {
  children: React.ReactNode;
  defaultValues?: Partial<SettingsState>;
};

export function SettingsProvider({ children, defaultValues }: Props) {
  const [openDrawer, setOpenDrawer] = useState(false);

  const [settings, setSettings] = useState<SettingsState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored), ...defaultValues };
      }
    } catch {
      // ignore
    }
    return { ...defaultSettings, ...defaultValues };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  const onUpdate = useCallback(
    <T extends keyof SettingsState>(name: T, value: SettingsState[T]) => {
      setSettings((prev) => ({ ...prev, [name]: value }));
    },
    []
  );

  const onReset = useCallback(() => {
    setSettings(defaultSettings);
  }, []);

  const canReset = useMemo(
    () =>
      settings.mode !== defaultSettings.mode ||
      settings.primaryColor !== defaultSettings.primaryColor ||
      settings.navLayout !== defaultSettings.navLayout ||
      settings.compact !== defaultSettings.compact,
    [settings]
  );

  const onOpenDrawer = useCallback(() => setOpenDrawer(true), []);
  const onCloseDrawer = useCallback(() => setOpenDrawer(false), []);
  const onToggleDrawer = useCallback(() => setOpenDrawer((prev) => !prev), []);

  const memoizedValue = useMemo<SettingsContextValue>(
    () => ({
      ...settings,
      onUpdate,
      onReset,
      canReset,
      openDrawer,
      onOpenDrawer,
      onCloseDrawer,
      onToggleDrawer,
    }),
    [settings, onUpdate, onReset, canReset, openDrawer, onOpenDrawer, onCloseDrawer, onToggleDrawer]
  );

  return createElement(SettingsContext.Provider, { value: memoizedValue }, children);
}
