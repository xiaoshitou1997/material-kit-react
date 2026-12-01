import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

import { useSettingsContext } from './context';

// ----------------------------------------------------------------------

export function SettingsButton() {
  const { onToggleDrawer } = useSettingsContext();

  return (
    <Tooltip title="Settings">
      <IconButton
        onClick={onToggleDrawer}
        sx={{
          width: 40,
          height: 40,
        }}
      >
        <Box
          component="span"
          sx={{
            display: 'flex',
            animation: 'spin 12s linear infinite',
            '@keyframes spin': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
          }}
        >
          <Iconify icon="solar:settings-bold-duotone" width={24} />
        </Box>
      </IconButton>
    </Tooltip>
  );
}
