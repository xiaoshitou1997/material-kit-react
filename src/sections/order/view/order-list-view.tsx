import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import TableContainer from '@mui/material/TableContainer';
import InputAdornment from '@mui/material/InputAdornment';
import TablePagination from '@mui/material/TablePagination';

import { fCurrency } from 'src/utils/format-number';

import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type OrderItem = {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
    avatarUrl: string;
  };
  createdAt: string;
  totalQuantity: number;
  subtotal: number;
  status: 'completed' | 'pending' | 'cancelled' | 'refunded';
};

const _orders: OrderItem[] = [
  {
    id: 'ord-1',
    orderNumber: '6012',
    customer: {
      name: 'Jayvion Simon',
      email: 'jayvion@example.com',
      avatarUrl: '/assets/images/avatar/avatar-1.webp',
    },
    createdAt: '2026-11-28',
    totalQuantity: 3,
    subtotal: 189.99,
    status: 'completed',
  },
  {
    id: 'ord-2',
    orderNumber: '6013',
    customer: {
      name: 'Lucian Obrien',
      email: 'lucian@example.com',
      avatarUrl: '/assets/images/avatar/avatar-2.webp',
    },
    createdAt: '2026-11-29',
    totalQuantity: 1,
    subtotal: 49.5,
    status: 'pending',
  },
  {
    id: 'ord-3',
    orderNumber: '6014',
    customer: {
      name: 'Deja Brady',
      email: 'deja@example.com',
      avatarUrl: '/assets/images/avatar/avatar-3.webp',
    },
    createdAt: '2026-11-29',
    totalQuantity: 5,
    subtotal: 312.0,
    status: 'completed',
  },
  {
    id: 'ord-4',
    orderNumber: '6015',
    customer: {
      name: 'Harrison Stein',
      email: 'harrison@example.com',
      avatarUrl: '/assets/images/avatar/avatar-4.webp',
    },
    createdAt: '2026-11-30',
    totalQuantity: 2,
    subtotal: 98.4,
    status: 'cancelled',
  },
  {
    id: 'ord-5',
    orderNumber: '6016',
    customer: {
      name: 'Reece Chung',
      email: 'reece@example.com',
      avatarUrl: '/assets/images/avatar/avatar-5.webp',
    },
    createdAt: '2026-12-01',
    totalQuantity: 4,
    subtotal: 245.8,
    status: 'completed',
  },
  {
    id: 'ord-6',
    orderNumber: '6017',
    customer: {
      name: 'Lainey Davidson',
      email: 'lainey@example.com',
      avatarUrl: '/assets/images/avatar/avatar-6.webp',
    },
    createdAt: '2026-12-01',
    totalQuantity: 2,
    subtotal: 110.0,
    status: 'pending',
  },
];

export function OrderListView() {
  const [filterName, setFilterName] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const dataFiltered = _orders.filter(
    (order) =>
      order.customer.name.toLowerCase().includes(filterName.toLowerCase()) ||
      order.orderNumber.includes(filterName)
  );

  const handleChangePage = useCallback((event: unknown, newPage: number) => {
    setPage(newPage);
  }, []);

  const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  }, []);

  return (
    <DashboardContent>
      <Box sx={{ mb: 5, display: 'flex', alignItems: 'center' }}>
        <Typography variant="h4" sx={{ flexGrow: 1 }}>
          Orders
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
        >
          New order
        </Button>
      </Box>

      <Card>
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center' }}>
          <TextField
            size="small"
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
            placeholder="Search order or customer…"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{ width: 320 }}
          />
        </Box>

        <Scrollbar>
          <TableContainer sx={{ minWidth: 800 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Order #</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="center">Items</TableCell>
                  <TableCell>Total Price</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {dataFiltered
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell sx={{ fontWeight: 'fontWeightBold' }}>
                        #{row.orderNumber}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar
                            alt={row.customer.name}
                            src={row.customer.avatarUrl}
                            sx={{ width: 36, height: 36 }}
                          >
                            {row.customer.name.charAt(0)}
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle2">{row.customer.name}</Typography>
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                              {row.customer.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>{row.createdAt}</TableCell>
                      <TableCell align="center">{row.totalQuantity}</TableCell>
                      <TableCell>{fCurrency(row.subtotal)}</TableCell>
                      <TableCell>
                        <Label
                          variant="soft"
                          color={
                            (row.status === 'completed' && 'success') ||
                            (row.status === 'pending' && 'warning') ||
                            'error'
                          }
                          sx={{ textTransform: 'capitalize' }}
                        >
                          {row.status}
                        </Label>
                      </TableCell>
                      <TableCell align="right">
                        <IconButton size="small">
                          <Iconify icon="eva:more-vertical-fill" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Scrollbar>

        <TablePagination
          component="div"
          count={dataFiltered.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Card>
    </DashboardContent>
  );
}
