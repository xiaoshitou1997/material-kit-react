import { useState, useCallback } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type ItemProps = {
  id: string;
  title: string;
  description: string;
  coverUrl: string;
};

type Props = {
  list: ItemProps[];
};

export function AppFeatured({ list }: Props) {
  const [selected, setSelected] = useState(0);

  const handlePrev = useCallback(() => {
    setSelected((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  }, [list.length]);

  const handleNext = useCallback(() => {
    setSelected((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  }, [list.length]);

  const currentItem = list[selected] || list[0];

  return (
    <Card sx={{ height: 1, minHeight: 280, position: 'relative', overflow: 'hidden' }}>
      {/* Background Image with Overlay */}
      <Box
        component="img"
        src={currentItem.coverUrl}
        alt={currentItem.title}
        sx={{
          top: 0,
          left: 0,
          width: 1,
          height: 1,
          objectFit: 'cover',
          position: 'absolute',
        }}
      />
      <Box
        sx={{
          top: 0,
          left: 0,
          width: 1,
          height: 1,
          position: 'absolute',
          background: (theme) =>
            `linear-gradient(to top, ${theme.vars.palette.grey[900]} 0%, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.2)} 100%)`,
        }}
      />

      {/* Header with dots and controls */}
      <Box
        sx={{
          top: 16,
          right: 16,
          zIndex: 9,
          position: 'absolute',
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {list.map((_, index) => (
            <Box
              key={index}
              onClick={() => setSelected(index)}
              sx={{
                width: index === selected ? 18 : 6,
                height: 6,
                borderRadius: 3,
                cursor: 'pointer',
                bgcolor: index === selected ? 'primary.main' : 'common.white',
                opacity: index === selected ? 1 : 0.4,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </Box>

        <IconButton
          size="small"
          onClick={handlePrev}
          sx={{
            color: 'common.white',
            bgcolor: 'rgba(0,0,0,0.3)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.5)' },
          }}
        >
          <Iconify icon="eva:arrow-ios-back-fill" width={16} />
        </IconButton>

        <IconButton
          size="small"
          onClick={handleNext}
          sx={{
            color: 'common.white',
            bgcolor: 'rgba(0,0,0,0.3)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.5)' },
          }}
        >
          <Iconify icon="eva:arrow-ios-forward-fill" width={16} />
        </IconButton>
      </Box>

      {/* Content */}
      <Box
        sx={{
          p: 3,
          left: 0,
          bottom: 0,
          zIndex: 9,
          width: 1,
          position: 'absolute',
          color: 'common.white',
        }}
      >
        <Typography
          variant="overline"
          sx={{ color: 'primary.light', fontWeight: 'fontWeightBold' }}
        >
          FEATURED APP
        </Typography>

        <Typography variant="h5" sx={{ mt: 1, mb: 1, fontWeight: 'fontWeightBold' }} noWrap>
          {currentItem.title}
        </Typography>

        <Typography variant="body2" sx={{ opacity: 0.8, color: 'grey.300' }} noWrap>
          {currentItem.description}
        </Typography>
      </Box>
    </Card>
  );
}
