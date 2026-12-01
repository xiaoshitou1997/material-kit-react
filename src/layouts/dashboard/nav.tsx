import type { Theme, SxProps, Breakpoint } from '@mui/material/styles';

import { useEffect } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Tooltip from '@mui/material/Tooltip';
import ListItem from '@mui/material/ListItem';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ListItemButton from '@mui/material/ListItemButton';
import Drawer, { drawerClasses } from '@mui/material/Drawer';

import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { useSettingsContext } from 'src/components/settings';

import { NavUpgrade } from '../components/nav-upgrade';

import type { NavItem } from '../nav-config-dashboard';
import type { WorkspacesPopoverProps } from '../components/workspaces-popover';

// ----------------------------------------------------------------------

export type NavContentProps = {
  data: NavItem[];
  slots?: {
    topArea?: React.ReactNode;
    bottomArea?: React.ReactNode;
  };
  workspaces: WorkspacesPopoverProps['data'];
  sx?: SxProps<Theme>;
  isMini?: boolean;
};

export function NavDesktop({
  sx,
  data,
  slots,
  workspaces,
  layoutQuery,
  isMini = false,
}: NavContentProps & { layoutQuery: Breakpoint }) {
  const theme = useTheme();
  const settings = useSettingsContext();

  const handleToggleLayout = () => {
    settings.onUpdate('navLayout', isMini ? 'vertical' : 'mini');
  };

  return (
    <Box
      sx={{
        pt: 2.5,
        px: isMini ? 1.5 : 2.5,
        top: 0,
        left: 0,
        height: 1,
        display: 'none',
        position: 'fixed',
        flexDirection: 'column',
        zIndex: 'var(--layout-nav-zIndex)',
        width: isMini ? '88px' : '280px',
        borderRight: `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}`,
        transition: theme.transitions.create(['width', 'padding'], {
          easing: 'var(--layout-transition-easing)',
          duration: 'var(--layout-transition-duration)',
        }),
        [theme.breakpoints.up(layoutQuery)]: {
          display: 'flex',
        },
        ...sx,
      }}
    >
      {/* Floating Toggle Collapse Button */}
      <IconButton
        size="small"
        onClick={handleToggleLayout}
        sx={{
          p: 0.5,
          top: 32,
          right: -13,
          zIndex: 1201,
          position: 'absolute',
          color: 'text.secondary',
          bgcolor: 'background.paper',
          border: `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
          boxShadow: theme.vars.customShadows.z1,
          '&:hover': {
            bgcolor: 'background.paper',
            color: 'text.primary',
          },
        }}
      >
        <Iconify
          width={16}
          icon={isMini ? 'eva:arrow-ios-forward-fill' : 'eva:arrow-ios-back-fill'}
        />
      </IconButton>

      <NavContent data={data} slots={slots} workspaces={workspaces} isMini={isMini} />
    </Box>
  );
}

// ----------------------------------------------------------------------

export function NavMobile({
  sx,
  data,
  open,
  slots,
  onClose,
  workspaces,
}: NavContentProps & { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      onClose();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      sx={{
        [`& .${drawerClasses.paper}`]: {
          pt: 2.5,
          px: 2.5,
          overflow: 'unset',
          width: 'var(--layout-nav-mobile-width)',
          ...sx,
        },
      }}
    >
      <NavContent data={data} slots={slots} workspaces={workspaces} isMini={false} />
    </Drawer>
  );
}

// ----------------------------------------------------------------------

export function NavContent({ data, slots, isMini = false, sx }: NavContentProps) {
  const pathname = usePathname();

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: isMini ? 'center' : 'flex-start', mb: 3 }}>
        <Logo />
      </Box>

      {slots?.topArea}

      <Scrollbar fillContent>
        <Box
          component="nav"
          sx={[
            {
              display: 'flex',
              flex: '1 1 auto',
              flexDirection: 'column',
            },
            ...(Array.isArray(sx) ? sx : [sx]),
          ]}
        >
          {data.map((section) => (
            <List disablePadding key={section.subheader || 'main'} sx={{ mb: 1.5 }}>
              {!isMini && section.subheader && (
                <Typography
                  variant="overline"
                  sx={{
                    px: 1.5,
                    mb: 0.75,
                    display: 'block',
                    color: 'text.disabled',
                    fontSize: 11,
                    fontWeight: 'fontWeightBold',
                  }}
                >
                  {section.subheader}
                </Typography>
              )}

              {section.items.map((item) => {
                const isActived =
                  item.path === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.path) && item.path !== '/';

                const button = (
                  <ListItemButton
                    disableGutters
                    component={RouterLink}
                    href={item.path}
                    sx={(theme) => ({
                      pl: isMini ? 0 : 2,
                      py: 1,
                      gap: isMini ? 0.5 : 2,
                      pr: isMini ? 0 : 1.5,
                      borderRadius: 0.75,
                      typography: 'body2',
                      fontWeight: 'fontWeightMedium',
                      color: theme.vars.palette.text.secondary,
                      minHeight: isMini ? 56 : 44,
                      flexDirection: isMini ? 'column' : 'row',
                      justifyContent: isMini ? 'center' : 'flex-start',
                      alignItems: 'center',
                      ...(isActived && {
                        fontWeight: 'fontWeightSemiBold',
                        color: theme.vars.palette.primary.main,
                        bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
                        '&:hover': {
                          bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.16),
                        },
                      }),
                    })}
                  >
                    <Box component="span" sx={{ width: 24, height: 24, display: 'flex' }}>
                      {item.icon}
                    </Box>

                    <Box
                      component="span"
                      sx={{
                        flexGrow: isMini ? 0 : 1,
                        fontSize: isMini ? '10px' : 'inherit',
                        textAlign: isMini ? 'center' : 'left',
                        lineHeight: 1.2,
                      }}
                    >
                      {item.title}
                    </Box>

                    {!isMini && item.info && item.info}
                  </ListItemButton>
                );

                return (
                  <ListItem disableGutters disablePadding key={item.title} sx={{ mb: 0.5 }}>
                    {isMini ? (
                      <Tooltip title={item.title} placement="right">
                        <Box sx={{ width: 1 }}>{button}</Box>
                      </Tooltip>
                    ) : (
                      button
                    )}
                  </ListItem>
                );
              })}
            </List>
          ))}
        </Box>
      </Scrollbar>

      {slots?.bottomArea}

      {!isMini && <NavUpgrade />}
    </>
  );
}
