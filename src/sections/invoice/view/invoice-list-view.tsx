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

type InvoiceItem = {
  id: string;
  invoiceNumber: string;
  createDate: string;
  dueDate: string;
  price: number;
  sent: number;
  status: 'paid' | 'pending' | 'overdue' | 'draft';
  invoiceTo: {
    name: string;
    avatarUrl: string;
  };
};

const _invoicesList: InvoiceItem[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-1990',
    createDate: '2026-11-20',
    dueDate: '2026-12-05',
    price: 83.74,
    sent: 1,
    status: 'paid',
    invoiceTo: { name: 'Jayvion Simon', avatarUrl: '/assets/images/avatar/avatar-1.webp' },
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-1991',
    createDate: '2026-11-22',
    dueDate: '2026-11-28',
    price: 97.14,
    sent: 2,
    status: 'overdue',
    invoiceTo: { name: 'Lucian Obrien', avatarUrl: '/assets/images/avatar/avatar-2.webp' },
  },
  {
    id: 'inv-3',
    invoiceNumber: 'INV-1992',
    createDate: '2026-11-25',
    dueDate: '2026-12-10',
    price: 68.71,
    sent: 0,
    status: 'pending',
    invoiceTo: { name: 'Deja Brady', avatarUrl: '/assets/images/avatar/avatar-3.webp' },
  },
  {
    id: 'inv-4',
    invoiceNumber: 'INV-1993',
    createDate: '2026-11-27',
    dueDate: '2026-12-12',
    price: 85.21,
    sent: 1,
    status: 'paid',
    invoiceTo: { name: 'Harrison Stein', avatarUrl: '/assets/images/avatar/avatar-4.webp' },
  },
  {
    id: 'inv-5',
    invoiceNumber: 'INV-1994',
    createDate: '2026-11-30',
    dueDate: '2026-12-15',
    price: 52.17,
    sent: 1,
    status: 'paid',
    invoiceTo: { name: 'Reece Chung', avatarUrl: '/assets/images/avatar/avatar-5.webp' },
  },
  {
    id: 'inv-6',
    invoiceNumber: 'INV-1995',
    createDate: '2026-12-01',
    dueDate: '2026-12-20',
    price: 142.5,
    sent: 0,
    status: 'draft',
    invoiceTo: { name: 'Lainey Davidson', avatarUrl: '/assets/images/avatar/avatar-6.webp' },
  },
];

export function InvoiceListView() {
  const [filterName, setFilterName] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const dataFiltered = _invoicesList.filter(
    (inv) =>
      inv.invoiceTo.name.toLowerCase().includes(filterName.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(filterName.toLowerCase())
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
          Invoices
        </Typography>
        <Button
          variant="contained"
          color="inherit"
          startIcon={<Iconify icon="mingcute:add-line" />}
        >
          New invoice
        </Button>
      </Box>

      <Card>
        <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center' }}>
          <TextField
            size="small"
            value={filterName}
            onChange={(e) => setFilterName(e.target.value)}
            placeholder="Search invoice or client…"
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
                  <TableCell>Invoice #</TableCell>
                  <TableCell>Client</TableCell>
                  <TableCell>Create Date</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Amount</TableCell>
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
                        {row.invoiceNumber}
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Avatar
                            alt={row.invoiceTo.name}
                            src={row.invoiceTo.avatarUrl}
                            sx={{ width: 36, height: 36 }}
                          >
                            {row.invoiceTo.name.charAt(0)}
                          </Avatar>
                          <Typography variant="subtitle2">{row.invoiceTo.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{row.createDate}</TableCell>
                      <TableCell>{row.dueDate}</TableCell>
                      <TableCell>{fCurrency(row.price)}</TableCell>
                      <TableCell>
                        <Label
                          variant="soft"
                          color={
                            (row.status === 'paid' && 'success') ||
                            (row.status === 'pending' && 'warning') ||
                            (row.status === 'overdue' && 'error') ||
                            'default'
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
