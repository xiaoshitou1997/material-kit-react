import Card from '@mui/material/Card';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { fNumber } from 'src/utils/format-number';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = {
  title?: string;
  total: number;
  percent: number;
  chart: {
    color?: string;
  };
};

export function AppTopWidget({ title = '', total, percent, chart }: Props) {
  const theme = useTheme();

  const chartColor = chart.color || theme.vars.palette.primary.main;

  const chartOptions = useChart({
    chart: {
      sparkline: { enabled: true },
    },
    stroke: { width: 0 },
    colors: [chartColor],
    plotOptions: {
      radialBar: {
        hollow: { size: '64%' },
        dataLabels: {
          name: { show: false },
          value: {
            offsetY: 6,
            fontSize: '18px',
            fontWeight: 700,
            formatter: () => `${percent}%`,
          },
        },
      },
    },
  });

  return (
    <Card sx={{ p: 3, display: 'flex', alignItems: 'center', height: 1 }}>
      <Chart
        type="radialBar"
        series={[percent]}
        options={chartOptions}
        sx={{ width: 100, height: 100 }}
      />

      <div style={{ marginLeft: 16 }}>
        <Typography variant="h4">{fNumber(total)}</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', textTransform: 'capitalize' }}>
          {title}
        </Typography>
      </div>
    </Card>
  );
}
