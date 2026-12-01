import { varAlpha } from 'minimal-shared/utils';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Dialog from '@mui/material/Dialog';
import InputBase from '@mui/material/InputBase';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import ListItemButton from '@mui/material/ListItemButton';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type SearchItem = {
  title: string;
  path: string;
  group: string;
};

const SEARCH_ITEMS: SearchItem[] = [
  { title: 'App', path: '/', group: 'Overview' },
  { title: 'Ecommerce', path: '/dashboard/ecommerce', group: 'Overview' },
  { title: 'Analytics', path: '/dashboard/analytics', group: 'Overview' },
  { title: 'User', path: '/user', group: 'Management' },
  { title: 'Product', path: '/products', group: 'Management' },
  { title: 'Order', path: '/dashboard/order', group: 'Management' },
  { title: 'Invoice', path: '/dashboard/invoice', group: 'Management' },
  { title: 'Blog', path: '/blog', group: 'Management' },
  { title: 'Sign in', path: '/sign-in', group: 'Misc' },
  { title: '404 Not Found', path: '/404', group: 'Misc' },
];

export function Searchbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery('');
  }, []);

  const handleClickItem = useCallback(
    (path: string) => {
      handleClose();
      router.push(path);
    },
    [handleClose, router]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredItems = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.path.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <ButtonBase
        onClick={handleOpen}
        sx={{
          py: 0.5,
          px: 1,
          borderRadius: 1,
          display: 'flex',
          alignItems: 'center',
          gap: 0.75,
          color: 'text.disabled',
          border: (theme) => `1px solid ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
          '&:hover': {
            borderColor: 'text.primary',
            color: 'text.primary',
          },
        }}
      >
        <Iconify icon="eva:search-fill" width={18} />
        <Label
          color="default"
          sx={{ height: 20, px: 0.75, fontSize: 11, fontWeight: 'fontWeightBold' }}
        >
          ⌘K
        </Label>
      </ButtonBase>

      <Dialog
        fullWidth
        maxWidth="sm"
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            sx: {
              top: { xs: 40, sm: 80 },
              position: 'absolute',
              overflow: 'hidden',
              borderRadius: 2,
            },
          },
        }}
      >
        <Box
          sx={{
            p: 2.5,
            display: 'flex',
            alignItems: 'center',
            borderBottom: (theme) => `dashed 1px ${theme.vars.palette.divider}`,
          }}
        >
          <InputBase
            autoFocus
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
            startAdornment={
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" width={22} sx={{ color: 'text.disabled', mr: 1 }} />
              </InputAdornment>
            }
            sx={{ typography: 'h6', fontWeight: 'fontWeightNormal' }}
          />
          <Label
            color="default"
            onClick={handleClose}
            sx={{
              height: 22,
              px: 1,
              fontSize: 11,
              fontWeight: 'fontWeightBold',
              cursor: 'pointer',
            }}
          >
            Esc
          </Label>
        </Box>

        <Scrollbar sx={{ maxHeight: 360, p: 1.5 }}>
          {filteredItems.length === 0 ? (
            <Box sx={{ p: 3, textAlign: 'center', color: 'text.secondary' }}>
              No results found for &quot;{query}&quot;
            </Box>
          ) : (
            <List disablePadding>
              {filteredItems.map((item) => (
                <ListItemButton
                  key={item.path}
                  onClick={() => handleClickItem(item.path)}
                  sx={{
                    py: 1.25,
                    px: 2,
                    borderRadius: 1,
                    mb: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2">{item.title}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {item.path}
                    </Typography>
                  </Box>

                  <Label variant="soft" color="default" sx={{ fontSize: 11 }}>
                    {item.group}
                  </Label>
                </ListItemButton>
              ))}
            </List>
          )}
        </Scrollbar>
      </Dialog>
    </>
  );
}
