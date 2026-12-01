import type { PresetColor } from 'src/theme/core/color-presets';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ButtonBase from '@mui/material/ButtonBase';
import { useColorScheme, alpha as hexAlpha } from '@mui/material/styles';

import { primaryColorPresets } from 'src/theme/core/color-presets';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { useSettingsContext } from './context';

// ----------------------------------------------------------------------

const PRESET_OPTIONS: PresetColor[] = ['default', 'cyan', 'purple', 'blue', 'orange', 'red'];

export function SettingsDrawer() {
  const settings = useSettingsContext();
  const { mode, setMode } = useColorScheme();

  const handleModeChange = (newMode: 'light' | 'dark') => {
    settings.onUpdate('mode', newMode);
    setMode(newMode);
  };

  const isDarkMode = (mode || settings.mode) === 'dark';

  return (
    <Drawer
      anchor="right"
      open={settings.openDrawer}
      onClose={settings.onCloseDrawer}
      slotProps={{
        paper: {
          sx: {
            width: 320,
            p: 0,
          },
        },
      }}
    >
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6">Settings</Typography>

        <Stack direction="row" spacing={0.5} alignItems="center">
          {settings.canReset && (
            <Tooltip title="Reset">
              <IconButton onClick={settings.onReset} size="small">
                <Iconify icon="solar:restart-bold" />
              </IconButton>
            </Tooltip>
          )}

          <IconButton onClick={settings.onCloseDrawer} size="small">
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Stack>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Scrollbar sx={{ p: 2.5, height: 1 }}>
        <Stack spacing={3}>
          {/* Mode */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1.5, color: 'text.secondary' }}>
              Mode
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                p: 0.5,
                borderRadius: 1.5,
                bgcolor: (theme) => varAlpha(theme.vars.palette.grey['500Channel'], 0.08),
              }}
            >
              <ButtonBase
                onClick={() => handleModeChange('light')}
                sx={{
                  flex: 1,
                  py: 1,
                  borderRadius: 1,
                  typography: 'subtitle2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  bgcolor: !isDarkMode ? 'background.paper' : 'transparent',
                  boxShadow: !isDarkMode ? (theme) => theme.vars.customShadows.z1 : 'none',
                }}
              >
                <Iconify icon="solar:sun-bold-duotone" width={20} />
                Light
              </ButtonBase>

              <ButtonBase
                onClick={() => handleModeChange('dark')}
                sx={{
                  flex: 1,
                  py: 1,
                  borderRadius: 1,
                  typography: 'subtitle2',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  bgcolor: isDarkMode ? 'background.paper' : 'transparent',
                  boxShadow: isDarkMode ? (theme) => theme.vars.customShadows.z1 : 'none',
                }}
              >
                <Iconify icon="solar:moon-bold-duotone" width={20} />
                Dark
              </ButtonBase>
            </Stack>
          </Box>

          <Divider sx={{ borderStyle: 'dashed' }} />

          {/* Nav Layout */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1.5, color: 'text.secondary' }}>
              Nav Layout
            </Typography>

            <Stack direction="row" spacing={1.5}>
              <ButtonBase
                onClick={() => settings.onUpdate('navLayout', 'vertical')}
                sx={{
                  flex: 1,
                  p: 1.5,
                  borderRadius: 1.5,
                  border: (theme) =>
                    `solid 1px ${
                      settings.navLayout === 'vertical'
                        ? theme.vars.palette.primary.main
                        : varAlpha(theme.vars.palette.grey['500Channel'], 0.16)
                    }`,
                  bgcolor: (theme) =>
                    settings.navLayout === 'vertical'
                      ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08)
                      : 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Iconify icon="solar:sidebar-minimalistic-outline" width={24} />
                <Typography variant="caption" sx={{ fontWeight: 'fontWeightBold' }}>
                  Vertical
                </Typography>
              </ButtonBase>

              <ButtonBase
                onClick={() => settings.onUpdate('navLayout', 'mini')}
                sx={{
                  flex: 1,
                  p: 1.5,
                  borderRadius: 1.5,
                  border: (theme) =>
                    `solid 1px ${
                      settings.navLayout === 'mini'
                        ? theme.vars.palette.primary.main
                        : varAlpha(theme.vars.palette.grey['500Channel'], 0.16)
                    }`,
                  bgcolor: (theme) =>
                    settings.navLayout === 'mini'
                      ? varAlpha(theme.vars.palette.primary.mainChannel, 0.08)
                      : 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 1,
                }}
              >
                <Iconify icon="solar:siderbar-outline" width={24} />
                <Typography variant="caption" sx={{ fontWeight: 'fontWeightBold' }}>
                  Mini
                </Typography>
              </ButtonBase>
            </Stack>
          </Box>

          <Divider sx={{ borderStyle: 'dashed' }} />

          {/* Color Presets */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1.5, color: 'text.secondary' }}>
              Color Presets
            </Typography>

            <Box
              sx={{
                display: 'grid',
                gap: 1.5,
                gridTemplateColumns: 'repeat(3, 1fr)',
              }}
            >
              {PRESET_OPTIONS.map((preset) => {
                const isSelected = settings.primaryColor === preset;
                const colorValue = primaryColorPresets[preset].main;

                return (
                  <ButtonBase
                    key={preset}
                    onClick={() => settings.onUpdate('primaryColor', preset)}
                    sx={{
                      height: 56,
                      borderRadius: 1.5,
                      border: (theme) =>
                        `solid 1px ${
                          isSelected
                            ? colorValue
                            : varAlpha(theme.vars.palette.grey['500Channel'], 0.16)
                        }`,
                      bgcolor: isSelected ? hexAlpha(colorValue, 0.12) : 'transparent',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 0.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        bgcolor: colorValue,
                        boxShadow: isSelected ? `0 0 0 3px ${hexAlpha(colorValue, 0.3)}` : 'none',
                      }}
                    />
                    <Typography variant="caption" sx={{ textTransform: 'capitalize' }}>
                      {preset}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          <Divider sx={{ borderStyle: 'dashed' }} />

          {/* Compact */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="subtitle2">Compact Layout</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Narrow content width
              </Typography>
            </Box>
            <Switch
              checked={settings.compact}
              onChange={(e) => settings.onUpdate('compact', e.target.checked)}
            />
          </Box>
        </Stack>
      </Scrollbar>
    </Drawer>
  );
}
