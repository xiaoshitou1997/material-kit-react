import type { ThemeProviderProps as MuiThemeProviderProps } from '@mui/material/styles';

import { useMemo } from 'react';

import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider as ThemeVarsProvider } from '@mui/material/styles';

import { useSettingsContext } from 'src/components/settings';

import { createTheme } from './create-theme';

import type {} from './extend-theme-types';
import type { ThemeOptions } from './types';

// ----------------------------------------------------------------------

export type ThemeProviderProps = Partial<MuiThemeProviderProps> & {
  themeOverrides?: ThemeOptions;
};

export function ThemeProvider({ themeOverrides, children, ...other }: ThemeProviderProps) {
  const settings = useSettingsContext();

  const theme = useMemo(
    () =>
      createTheme({
        primaryColor: settings.primaryColor,
        themeOverrides,
      }),
    [settings.primaryColor, themeOverrides]
  );

  return (
    <ThemeVarsProvider
      disableTransitionOnChange
      theme={theme}
      defaultMode={settings.mode === 'dark' ? 'dark' : 'light'}
      modeStorageKey="theme-mode"
      {...other}
    >
      <CssBaseline />
      {children}
    </ThemeVarsProvider>
  );
}
