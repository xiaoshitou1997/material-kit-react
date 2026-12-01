import { useState, useCallback } from 'react';

import Card from '@mui/material/Card';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { Chart, useChart } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = {
  title?: string;
  subheader?: string;
  chart: {
    categories?: string[];
    colors?: string[];
    series: {
      year: string;
      data: {
        name: string;
        data: number[];
      }[];
    }[];
  };
};

export function AppAreaInstalled({
  title = 'Area installed',
  subheader = '(+43%) than last year',
  chart,
}: Props) {
  const theme = useTheme();

  const [selectedYear, setSelectedYear] = useState('2023');

  const handleChangeYear = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedYear(event.target.value);
  }, []);

  const currentYearSeries =
    chart.series.find((i) => i.year === selectedYear)?.data || chart.series[0].data;

  const chartColors = chart.colors || [
    theme.vars.palette.primary.main,
    theme.vars.palette.warning.main,
    theme.vars.palette.info.main,
  ];

  const chartOptions = useChart({
    colors: chartColors,
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    xaxis: {
      categories: chart.categories || [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
    },
    tooltip: {
      y: {
        formatter: (val: number) => `${val}k`,
      },
    },
    plotOptions: {
      bar: {
        columnWidth: '40%',
        borderRadius: 4,
      },
    },
  });

  return (
    <Card sx={{ height: 1 }}>
      <CardHeader
        title={title}
        subheader={subheader}
        action={
          <TextField
            select
            size="small"
            value={selectedYear}
            onChange={handleChangeYear}
            sx={{ width: 100 }}
          >
            {chart.series.map((item) => (
              <MenuItem key={item.year} value={item.year}>
                {item.year}
              </MenuItem>
            ))}
          </TextField>
        }
      />

      <Chart
        type="bar"
        series={currentYearSeries}
        options={chartOptions}
        sx={{ height: 320, py: 2.5, pl: 1, pr: 2.5 }}
      />
    </Card>
  );
}
