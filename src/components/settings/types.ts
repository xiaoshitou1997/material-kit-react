import type { PresetColor } from 'src/theme/core/color-presets';

export type ThemeMode = 'light' | 'dark' | 'system';

export type SettingsState = {
  mode: ThemeMode;
  primaryColor: PresetColor;
  navLayout: 'vertical' | 'mini';
  compact: boolean;
};

export type SettingsContextValue = SettingsState & {
  onUpdate: <T extends keyof SettingsState>(name: T, value: SettingsState[T]) => void;
  onReset: () => void;
  canReset: boolean;
  openDrawer: boolean;
  onOpenDrawer: () => void;
  onCloseDrawer: () => void;
  onToggleDrawer: () => void;
};
