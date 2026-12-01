import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = {
  title?: string;
  subheader?: string;
  chart: {
    colors?: string[];
    series: {
      label: string;
      value: number;
    }[];
  };
};

export function AppCurrentDownload({
  title = 'Current download',
  subheader = 'Downloaded by operating system',
  chart,
}: Props) {
  const theme = useTheme();

  const chartSeries = chart.series.map((item) => item.value);
  const chartLabels = chart.series.map((item) => item.label);

  const chartColors = chart.colors || [
    theme.vars.palette.primary.main,
    theme.vars.palette.info.main,
    theme.vars.palette.warning.main,
    theme.vars.palette.error.main,
  ];

  const total = chartSeries.reduce((acc, curr) => acc + curr, 0);

  const chartOptions = useChart({
    chart: {
      sparkline: { enabled: true },
    },
    colors: chartColors,
    labels: chartLabels,
    stroke: { width: 0 },
    legend: {
      show: true,
      position: 'bottom',
      horizontalAlign: 'center',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            value: {
              formatter: (val: number | string) => fNumber(Number(val)),
            },
            total: {
              show: true,
              label: 'Total',
              formatter: () => fNumber(total),
            },
          },
        },
      },
    },
  });

  return (
    <Card sx={{ height: 1 }}>
      <CardHeader title={title} subheader={subheader} sx={{ mb: 2 }} />

      <Divider sx={{ borderStyle: 'dashed' }} />

      <Chart type="donut" series={chartSeries} options={chartOptions} sx={{ height: 280, my: 3 }} />
    </Card>
  );
}
