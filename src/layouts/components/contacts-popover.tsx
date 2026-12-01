import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Popover from '@mui/material/Popover';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type ContactItem = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  status: 'online' | 'offline' | 'busy' | 'alway';
  lastActivity: string;
};

const _contacts: ContactItem[] = [
  {
    id: '1',
    name: 'Jayvion Simon',
    email: 'jayvion@example.com',
    avatarUrl: '/assets/images/avatar/avatar-1.webp',
    status: 'online',
    lastActivity: 'online',
  },
  {
    id: '2',
    name: 'Lucian Obrien',
    email: 'lucian@example.com',
    avatarUrl: '/assets/images/avatar/avatar-2.webp',
    status: 'online',
    lastActivity: 'online',
  },
  {
    id: '3',
    name: 'Deja Brady',
    email: 'deja@example.com',
    avatarUrl: '/assets/images/avatar/avatar-3.webp',
    status: 'offline',
    lastActivity: '2 days',
  },
  {
    id: '4',
    name: 'Harrison Stein',
    email: 'harrison@example.com',
    avatarUrl: '/assets/images/avatar/avatar-4.webp',
    status: 'busy',
    lastActivity: 'busy',
  },
  {
    id: '5',
    name: 'Reece Chung',
    email: 'reece@example.com',
    avatarUrl: '/assets/images/avatar/avatar-5.webp',
    status: 'offline',
    lastActivity: '4 days',
  },
  {
    id: '6',
    name: 'Lainey Davidson',
    email: 'lainey@example.com',
    avatarUrl: '/assets/images/avatar/avatar-6.webp',
    status: 'online',
    lastActivity: 'online',
  },
  {
    id: '7',
    name: 'Cristopher Cardenas',
    email: 'cristopher@example.com',
    avatarUrl: '/assets/images/avatar/avatar-7.webp',
    status: 'offline',
    lastActivity: '1 week',
  },
  {
    id: '8',
    name: 'Melanie Hall',
    email: 'melanie@example.com',
    avatarUrl: '/assets/images/avatar/avatar-8.webp',
    status: 'online',
    lastActivity: 'online',
  },
  {
    id: '9',
    name: 'Angelique Morse',
    email: 'angelique@example.com',
    avatarUrl: '/assets/images/avatar/avatar-9.webp',
    status: 'offline',
    lastActivity: '3 days',
  },
  {
    id: '10',
    name: 'Garry Mckinney',
    email: 'garry@example.com',
    avatarUrl: '/assets/images/avatar/avatar-10.webp',
    status: 'online',
    lastActivity: 'online',
  },
];

export function ContactsPopover() {
  const [openPopover, setOpenPopover] = useState<HTMLButtonElement | null>(null);

  const handleOpenPopover = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(event.currentTarget);
  }, []);

  const handleClosePopover = useCallback(() => {
    setOpenPopover(null);
  }, []);

  return (
    <>
      <Tooltip title="Contacts">
        <IconButton
          color={openPopover ? 'primary' : 'default'}
          onClick={handleOpenPopover}
          sx={{ width: 40, height: 40 }}
        >
          <Iconify icon="solar:users-group-rounded-bold-duotone" width={24} />
        </IconButton>
      </Tooltip>

      <Popover
        open={!!openPopover}
        anchorEl={openPopover}
        onClose={handleClosePopover}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              width: 320,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            },
          },
        }}
      >
        <Box sx={{ p: 2.5, pb: 1.5 }}>
          <Typography variant="h6">Contacts ({_contacts.length})</Typography>
        </Box>

        <Scrollbar sx={{ height: 320 }}>
          <List disablePadding sx={{ p: 1 }}>
            {_contacts.map((contact) => (
              <ListItemButton
                key={contact.id}
                sx={{
                  py: 1,
                  px: 1.5,
                  borderRadius: 1,
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <ListItemAvatar sx={{ minWidth: 44 }}>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    variant="dot"
                    sx={{
                      '& .MuiBadge-badge': {
                        bgcolor:
                          contact.status === 'online'
                            ? 'success.main'
                            : contact.status === 'busy'
                              ? 'error.main'
                              : 'text.disabled',
                      },
                    }}
                  >
                    <Avatar
                      src={contact.avatarUrl}
                      alt={contact.name}
                      sx={{ width: 36, height: 36 }}
                    >
                      {contact.name.charAt(0)}
                    </Avatar>
                  </Badge>
                </ListItemAvatar>

                <ListItemText
                  primary={contact.name}
                  secondary={contact.status === 'online' ? 'online' : contact.lastActivity}
                  primaryTypographyProps={{ typography: 'subtitle2', noWrap: true }}
                  secondaryTypographyProps={{
                    typography: 'caption',
                    color: contact.status === 'online' ? 'success.main' : 'text.disabled',
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Scrollbar>
      </Popover>
    </>
  );
}
