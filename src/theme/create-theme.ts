import type { Theme } from '@mui/material/styles';

import { createPaletteChannel } from 'minimal-shared/utils';

import { createTheme as createMuiTheme } from '@mui/material/styles';

import { shadows } from './core/shadows';
import { themeConfig } from './theme-config';
import { components } from './core/components';
import { typography } from './core/typography';
import { primaryColorPresets } from './core/color-presets';
import { customShadows, createShadowColor } from './core/custom-shadows';
import { text, action, palette, background, basePalette } from './core/palette';

import type { ThemeOptions } from './types';
import type { PresetColor } from './core/color-presets';

// ----------------------------------------------------------------------

export const baseTheme: ThemeOptions = {
  colorSchemes: {
    light: {
      palette: palette.light,
      shadows: shadows.light,
      customShadows: customShadows.light,
    },
    dark: {
      palette: palette.dark,
      shadows: shadows.dark,
      customShadows: customShadows.dark,
    },
  },
  components,
  typography,
  shape: { borderRadius: 8 },
  cssVariables: themeConfig.cssVariables,
};

// ----------------------------------------------------------------------

type CreateThemeProps = {
  primaryColor?: PresetColor;
  themeOverrides?: ThemeOptions;
};

export function createTheme({
  primaryColor = 'default',
  themeOverrides = {},
}: CreateThemeProps = {}): Theme {
  const selectedPreset = primaryColorPresets[primaryColor] || primaryColorPresets.default;
  const { lighter, light, main, dark, darker, contrastText } = selectedPreset;
  const primaryChannel = createPaletteChannel({ lighter, light, main, dark, darker, contrastText });

  const customPalette = {
    ...basePalette,
    primary: primaryChannel,
  };

  const dynamicTheme: ThemeOptions = {
    ...baseTheme,
    colorSchemes: {
      light: {
        palette: {
          ...customPalette,
          text: text.light,
          background: background.light,
          action: action.light,
        },
        shadows: shadows.light,
        customShadows: {
          ...customShadows.light,
          primary: createShadowColor(primaryChannel.mainChannel),
        },
      },
      dark: {
        palette: {
          ...customPalette,
          text: text.dark,
          background: background.dark,
          action: action.dark,
        },
        shadows: shadows.dark,
        customShadows: {
          ...customShadows.dark,
          primary: createShadowColor(primaryChannel.mainChannel),
        },
      },
    },
  };

  const theme = createMuiTheme(dynamicTheme, themeOverrides);

  return theme;
}
