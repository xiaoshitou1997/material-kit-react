import { useState } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Switch from '@mui/material/Switch';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import FormControlLabel from '@mui/material/FormControlLabel';

import type { UserProps } from './user-table-row';

type Props = {
  user: UserProps | null;
  onClose: () => void;
  onSave: (user: UserProps) => void;
};

export function UserFormDialog({ user, onClose, onSave }: Props) {
  const [form, setForm] = useState<UserProps>(() => user ?? {
    id: crypto.randomUUID(), name: '', company: '', role: '', status: 'active',
    avatarUrl: '', isVerified: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (!form.name.trim() || !form.company.trim() || !form.role.trim()) return;
    onSave({ ...form, name: form.name.trim(), company: form.company.trim(), role: form.role.trim() });
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{user ? 'Edit user' : 'New user'}</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ pt: 1 }}>
            <TextField label="Name" value={form.name} required error={submitted && !form.name.trim()} helperText={submitted && !form.name.trim() ? 'Enter a name' : undefined} onChange={(e) => setForm({ ...form, name: e.target.value })} fullWidth />
            <TextField label="Company" value={form.company} required error={submitted && !form.company.trim()} helperText={submitted && !form.company.trim() ? 'Enter a company' : undefined} onChange={(e) => setForm({ ...form, company: e.target.value })} fullWidth />
            <TextField label="Role" value={form.role} required error={submitted && !form.role.trim()} helperText={submitted && !form.role.trim() ? 'Enter a role' : undefined} onChange={(e) => setForm({ ...form, role: e.target.value })} fullWidth />
            <TextField select label="Status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} fullWidth>
              <MenuItem value="active">Active</MenuItem><MenuItem value="banned">Banned</MenuItem>
            </TextField>
            <FormControlLabel label="Verified" control={<Switch checked={form.isVerified} onChange={(e) => setForm({ ...form, isVerified: e.target.checked })} />} />
          </Stack>
        </DialogContent>
        <DialogActions><Button onClick={onClose}>Cancel</Button><Button type="submit" variant="contained">Save</Button></DialogActions>
      </form>
    </Dialog>
  );
}
