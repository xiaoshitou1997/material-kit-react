import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { fPercent, fCurrency } from 'src/utils/format-number';

import { Iconify } from 'src/components/iconify';
import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = {
  title: string;
  total: number;
  percent: number;
  isCurrency?: boolean;
  chart: {
    color?: string;
    series: number[];
  };
};

export function EcommerceWidgetSummary({
  title,
  total,
  percent,
  isCurrency = false,
  chart,
}: Props) {
  const theme = useTheme();

  const isPositive = percent >= 0;
  const chartColor = chart.color || theme.vars.palette.primary.main;

  const chartOptions = useChart({
    colors: [chartColor],
    chart: {
      sparkline: { enabled: true },
    },
    stroke: {
      width: 2.5,
      curve: 'smooth',
    },
    tooltip: {
      x: { show: false },
      y: {
        formatter: (val: number) => (isCurrency ? fCurrency(val) : val.toString()),
        title: { formatter: () => '' },
      },
      marker: { show: false },
    },
  });

  return (
    <Card sx={{ p: 3, display: 'flex', alignItems: 'center' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1 }}>
          {title}
        </Typography>

        <Typography variant="h3" sx={{ mb: 1 }}>
          {isCurrency ? fCurrency(total) : total.toLocaleString()}
        </Typography>

        <Box sx={{ gap: 0.5, display: 'flex', alignItems: 'center', typography: 'subtitle2' }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              color: isPositive ? 'success.main' : 'error.main',
              typography: 'inherit',
            }}
          >
            <Iconify
              width={18}
              icon={
                isPositive
                  ? 'solar:double-alt-arrow-up-bold-duotone'
                  : 'solar:double-alt-arrow-down-bold-duotone'
              }
            />
            <Typography
              variant="subtitle2"
              component="span"
              sx={{ ml: 0.5, fontWeight: 'fontWeightBold' }}
            >
              {isPositive && '+'}
              {fPercent(percent)}
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            last week
          </Typography>
        </Box>
      </Box>

      <Chart
        type="line"
        series={[{ data: chart.series }]}
        options={chartOptions}
        sx={{ width: 96, height: 48 }}
      />
    </Card>
  );
}
