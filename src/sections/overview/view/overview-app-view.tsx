import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useTheme } from '@mui/material/styles';

import { DashboardContent } from 'src/layouts/dashboard';

import { AppWidget } from '../app-widget';
import { AppWelcome } from '../app-welcome';
import { AppFeatured } from '../app-featured';
import { AppTopWidget } from '../app-top-widget';
import { AppNewInvoice } from '../app-new-invoice';
import { AppAreaInstalled } from '../app-area-installed';
import { AppCurrentDownload } from '../app-current-download';
import { AppTopInstalledCountries } from '../app-top-installed-countries';

// ----------------------------------------------------------------------

const _appFeatured = [
  {
    id: 'app-feat-1',
    title: 'The Rise of Remote Work: Benefits, Challenges, and Future Trends',
    description: 'The aroma of freshly brewed coffee filled the air, awakening my senses.',
    coverUrl: '/assets/images/cover/cover-1.webp',
  },
  {
    id: 'app-feat-2',
    title: 'Understanding Blockchain Technology: Beyond Cryptocurrency',
    description:
      'The children giggled with joy as they ran through the sprinklers on a hot summer day.',
    coverUrl: '/assets/images/cover/cover-2.webp',
  },
  {
    id: 'app-feat-3',
    title: 'Mental Health in the Digital Age: Navigating Social Media and Well-being',
    description:
      'He carefully crafted a beautiful sculpture out of clay, his hands skillfully shaping.',
    coverUrl: '/assets/images/cover/cover-3.webp',
  },
];

const _invoices = [
  { id: 'INV-1990', category: 'Android', price: 83.74, status: 'paid' as const },
  { id: 'INV-1991', category: 'Mac', price: 97.14, status: 'out of date' as const },
  { id: 'INV-1992', category: 'Windows', price: 68.71, status: 'progress' as const },
  { id: 'INV-1993', category: 'Android', price: 85.21, status: 'paid' as const },
  { id: 'INV-1994', category: 'Mac', price: 52.17, status: 'paid' as const },
];

const _installedCountries = [
  { id: 'c-de', name: 'Germany', flag: '🇩🇪', android: 9910, windows: 1950, apple: 9120 },
  { id: 'c-gb', name: 'England', flag: '🇬🇧', android: 1950, windows: 9120, apple: 6980 },
  { id: 'c-fr', name: 'France', flag: '🇫🇷', android: 9120, windows: 6980, apple: 8490 },
  { id: 'c-kr', name: 'Korean', flag: '🇰🇷', android: 6980, windows: 8490, apple: 2030 },
  { id: 'c-us', name: 'USA', flag: '🇺🇸', android: 8490, windows: 2030, apple: 3360 },
];

export function OverviewAppView() {
  const theme = useTheme();

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        {/* Welcome Banner */}
        <Grid size={{ xs: 12, md: 8 }}>
          <AppWelcome
            title={`Welcome back 👋 \n Jaydon Frankie`}
            description="If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text."
            img={
              <Box
                component="img"
                alt="Dashboard illustration"
                src="/assets/illustrations/illustration-dashboard.webp"
                sx={{
                  maxWidth: 280,
                  maxHeight: 220,
                  objectFit: 'contain',
                }}
              />
            }
          />
        </Grid>

        {/* Featured Carousel */}
        <Grid size={{ xs: 12, md: 4 }}>
          <AppFeatured list={_appFeatured} />
        </Grid>

        {/* KPI Mini Trend Cards */}
        <Grid size={{ xs: 12, md: 4 }}>
          <AppWidget
            title="Total active users"
            percent={2.6}
            total={18765}
            chart={{
              colors: [theme.vars.palette.primary.main],
              series: [5, 18, 12, 51, 68, 11, 39, 37, 27, 20],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <AppWidget
            title="Total installed"
            percent={0.2}
            total={4876}
            chart={{
              colors: [theme.vars.palette.info.main],
              series: [20, 41, 63, 33, 28, 35, 50, 46, 11, 26],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <AppWidget
            title="Total downloads"
            percent={-0.1}
            total={678}
            chart={{
              colors: [theme.vars.palette.error.main],
              series: [8, 9, 31, 8, 16, 37, 8, 33, 46, 31],
            }}
          />
        </Grid>

        {/* Current Download (Donut) & Area Installed (Bar) */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppCurrentDownload
            chart={{
              series: [
                { label: 'Mac', value: 12244 },
                { label: 'Windows', value: 53345 },
                { label: 'iOS', value: 44313 },
                { label: 'Android', value: 78343 },
              ],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AppAreaInstalled
            chart={{
              series: [
                {
                  year: '2023',
                  data: [
                    { name: 'Asia', data: [10, 41, 35, 51, 49, 62, 69, 91, 148, 35, 51, 49] },
                    { name: 'Europe', data: [10, 34, 13, 56, 77, 88, 99, 77, 45, 13, 56, 77] },
                    { name: 'Americas', data: [5, 12, 28, 42, 55, 63, 71, 85, 102, 28, 42, 55] },
                  ],
                },
                {
                  year: '2024',
                  data: [
                    { name: 'Asia', data: [148, 91, 69, 62, 49, 51, 35, 41, 10, 62, 49, 51] },
                    { name: 'Europe', data: [45, 77, 99, 88, 77, 56, 13, 34, 10, 88, 77, 56] },
                    { name: 'Americas', data: [102, 85, 71, 63, 55, 42, 28, 12, 5, 63, 55, 42] },
                  ],
                },
              ],
            }}
          />
        </Grid>

        {/* New Invoices */}
        <Grid size={{ xs: 12, lg: 8 }}>
          <AppNewInvoice tableData={_invoices} />
        </Grid>

        {/* Top Installed Countries */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AppTopInstalledCountries list={_installedCountries} />
        </Grid>

        {/* Radial conversion widgets */}
        <Grid size={{ xs: 12, md: 6 }}>
          <AppTopWidget
            title="Conversion"
            total={38566}
            percent={48}
            chart={{ color: theme.vars.palette.primary.main }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <AppTopWidget
            title="Applications"
            total={55566}
            percent={75}
            chart={{ color: theme.vars.palette.info.main }}
          />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
