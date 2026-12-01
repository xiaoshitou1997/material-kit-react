import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';

import { DashboardContent } from 'src/layouts/dashboard';

import { AppWelcome } from '../app-welcome';
import { AppFeatured } from '../app-featured';
import { AppNewInvoice } from '../app-new-invoice';
import { EcommerceYearlySales } from '../ecommerce-yearly-sales';
import { EcommerceSaleByGender } from '../ecommerce-sale-by-gender';
import { EcommerceWidgetSummary } from '../ecommerce-widget-summary';

// ----------------------------------------------------------------------

const _ecomFeatured = [
  {
    id: 'ecom-1',
    title: 'Classic Leather Loafers',
    description: 'Special offers available for selected summer styles.',
    coverUrl: '/assets/images/cover/cover-4.webp',
  },
  {
    id: 'ecom-2',
    title: 'Urban Explorer Sneaker',
    description: 'Lightweight and durable running shoes for everyday comfort.',
    coverUrl: '/assets/images/cover/cover-5.webp',
  },
];

const _invoices = [
  { id: 'INV-1990', category: 'Sneakers', price: 129.99, status: 'paid' as const },
  { id: 'INV-1991', category: 'Apparel', price: 49.5, status: 'paid' as const },
  { id: 'INV-1992', category: 'Accessories', price: 89.0, status: 'progress' as const },
  { id: 'INV-1993', category: 'Footwear', price: 199.99, status: 'paid' as const },
  { id: 'INV-1994', category: 'Outdoor', price: 75.0, status: 'out of date' as const },
];

export function OverviewEcommerceView() {
  const theme = useTheme();

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        {/* Welcome Banner */}
        <Grid size={{ xs: 12, md: 8 }}>
          <AppWelcome
            title={`Congratulations 🎉 \n Jaydon Frankie`}
            description="Best seller of the month you have done 57.6% more sales today."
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
            action={
              <Button variant="contained" color="primary">
                Go now
              </Button>
            }
          />
        </Grid>

        {/* Featured Products */}
        <Grid size={{ xs: 12, md: 4 }}>
          <AppFeatured list={_ecomFeatured} />
        </Grid>

        {/* Metric Cards */}
        <Grid size={{ xs: 12, md: 4 }}>
          <EcommerceWidgetSummary
            title="Product sold"
            percent={2.6}
            total={765}
            chart={{
              color: theme.vars.palette.primary.main,
              series: [22, 8, 35, 50, 82, 84, 77, 12],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <EcommerceWidgetSummary
            title="Total balance"
            percent={-0.1}
            total={18765}
            isCurrency
            chart={{
              color: theme.vars.palette.warning.main,
              series: [56, 47, 40, 62, 73, 30, 23, 54],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <EcommerceWidgetSummary
            title="Sales profit"
            percent={0.6}
            total={4876}
            isCurrency
            chart={{
              color: theme.vars.palette.error.main,
              series: [40, 70, 50, 28, 70, 75, 7, 64],
            }}
          />
        </Grid>

        {/* Sale by gender & Yearly Sales */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <EcommerceSaleByGender
            chart={{
              series: [
                { label: 'Mens', value: 44 },
                { label: 'Womens', value: 75 },
                { label: 'Kids', value: 23 },
              ],
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <EcommerceYearlySales
            chart={{
              series: [
                {
                  year: '2023',
                  data: [
                    {
                      name: 'Total income',
                      data: [10, 41, 35, 51, 49, 62, 69, 91, 148, 35, 51, 49],
                    },
                    {
                      name: 'Total expenses',
                      data: [10, 34, 13, 56, 77, 88, 99, 77, 45, 13, 56, 77],
                    },
                  ],
                },
                {
                  year: '2024',
                  data: [
                    {
                      name: 'Total income',
                      data: [51, 35, 41, 10, 91, 69, 62, 49, 35, 51, 49, 148],
                    },
                    {
                      name: 'Total expenses',
                      data: [56, 13, 34, 10, 77, 99, 88, 77, 45, 13, 56, 77],
                    },
                  ],
                },
              ],
            }}
          />
        </Grid>

        {/* Recent Invoices */}
        <Grid size={{ xs: 12 }}>
          <AppNewInvoice title="Recent Orders & Invoices" tableData={_invoices} />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
