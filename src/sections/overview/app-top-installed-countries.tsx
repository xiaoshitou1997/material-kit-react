import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';

import { fNumber } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type ItemProps = {
  id: string;
  name: string;
  flag: string;
  android: number;
  windows: number;
  apple: number;
};

type Props = {
  title?: string;
  subheader?: string;
  list: ItemProps[];
};

export function AppTopInstalledCountries({
  title = 'Top installed countries',
  subheader = '',
  list,
}: Props) {
  const theme = useTheme();

  return (
    <Card sx={{ height: 1 }}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Scrollbar>
        <Box sx={{ p: 3, pt: 0, minWidth: 360 }}>
          {list.map((country) => (
            <Box
              key={country.id}
              sx={{
                display: 'flex',
                alignItems: 'center',
                py: 1.5,
                borderBottom: `dashed 1px ${theme.vars.palette.divider}`,
                '&:last-of-type': { borderBottom: 'none' },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1, minWidth: 120 }}>
                <Typography variant="body1" sx={{ mr: 1.5, fontSize: 20 }}>
                  {country.flag}
                </Typography>
                <Typography variant="subtitle2">{country.name}</Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Iconify
                    icon="ant-design:android-filled"
                    width={16}
                    sx={{ color: 'text.disabled' }}
                  />
                  <Typography variant="body2">{fNumber(country.android)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Iconify
                    icon="ant-design:windows-filled"
                    width={16}
                    sx={{ color: 'text.disabled' }}
                  />
                  <Typography variant="body2">{fNumber(country.windows)}</Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Iconify
                    icon="ant-design:apple-filled"
                    width={16}
                    sx={{ color: 'text.disabled' }}
                  />
                  <Typography variant="body2">{fNumber(country.apple)}</Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Scrollbar>
    </Card>
  );
}
