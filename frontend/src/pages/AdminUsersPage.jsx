import {
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createAdminUserRequest, getAdminUsersRequest } from "../api/admin";
import AppShell from "../components/layout/AppShell";
import EmptyState from "../components/common/EmptyState";
import { notify } from "../utils/toast";

const initialForm = {
  name: "",
  email: "",
  address: "",
  password: "",
  role: "USER"
};

const initialQuery = {
  page: 1,
  pageSize: 10,
  sortBy: "name",
  sortOrder: "asc",
  search: "",
  role: "USER",
  name: "",
  email: "",
  address: ""
};

const validateUserForm = (form) => {
  if (form.name.trim().length < 20 || form.name.trim().length > 60) {
    return "Name must be between 20 and 60 characters";
  }
  if (!/\S+@\S+\.\S+/.test(form.email)) {
    return "Email must be valid";
  }
  if (!form.address.trim() || form.address.trim().length > 400) {
    return "Address must be between 1 and 400 characters";
  }
  if (!/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(form.password)) {
    return "Password must be 8-16 chars with one uppercase and one special character";
  }
  return null;
};

const AdminUsersPage = () => {
  const [query, setQuery] = useState(initialQuery);
  const [data, setData] = useState({ items: [], pagination: {} });
  const [form, setForm] = useState(initialForm);

  const loadUsers = async () => {
    const response = await getAdminUsersRequest(query);
    setData(response.data.data);
  };

  useEffect(() => {
    loadUsers();
  }, [query]);

  const handleCreate = async () => {
    try {
      const errorMessage = validateUserForm(form);
      if (errorMessage) {
        notify(errorMessage);
        return;
      }
      await createAdminUserRequest({ ...form, role: "USER" });
      setForm(initialForm);
      loadUsers();
      notify("User created");
    } catch (error) {
      notify(error.response?.data?.message || "Failed to create user");
    }
  };

  return (
    <AppShell>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Manage Users
        </Typography>
        <Typography color="text.secondary">
          Create normal users, refine the directory with readable filters, and review results in a cleaner table layout.
        </Typography>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={12} xl={4}>
          <Paper sx={{ p: 3.5, height: "100%", background: "linear-gradient(180deg, #fffdf8 0%, #f8f3ea 100%)" }}>
            <Typography variant="h6" gutterBottom>
              Create User
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Add a normal user directly from this tab. Admin and store accounts are managed from the dashboard.
            </Typography>
            <Stack spacing={2}>
              <TextField fullWidth label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <TextField fullWidth label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={3}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <Button variant="contained" size="large" onClick={handleCreate}>
                Create User
              </Button>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} xl={8}>
          <Paper sx={{ p: 3.5 }}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              spacing={2}
              sx={{ mb: 3 }}
            >
              <Box>
                <Typography variant="h6">User Directory</Typography>
                <Typography variant="body2" color="text.secondary">
                  Filter, sort, and review the normal user list without cramped controls.
                </Typography>
              </Box>
              <Button variant="outlined" onClick={() => setQuery(initialQuery)}>
                Clear Filters
              </Button>
            </Stack>
            <Grid container spacing={2.25} sx={{ mb: 3 }}>
              <Grid item xs={12} md={6} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Search"
                  value={query.search}
                  onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Filter Name"
                  value={query.name}
                  onChange={(e) => setQuery({ ...query, name: e.target.value, page: 1 })}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Filter Email"
                  value={query.email}
                  onChange={(e) => setQuery({ ...query, email: e.target.value, page: 1 })}
                />
              </Grid>
              <Grid item xs={12} md={6} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  label="Filter Address"
                  value={query.address}
                  onChange={(e) => setQuery({ ...query, address: e.target.value, page: 1 })}
                />
              </Grid>
              <Grid item xs={12} md={4} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  select
                  label="Sort By"
                  value={query.sortBy}
                  onChange={(e) => setQuery({ ...query, sortBy: e.target.value })}
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="email">Email</MenuItem>
                  <MenuItem value="role">Role</MenuItem>
                  <MenuItem value="createdAt">Joined Date</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} md={4} xl={3}>
                <TextField
                  fullWidth
                  size="small"
                  select
                  label="Order"
                  value={query.sortOrder}
                  onChange={(e) => setQuery({ ...query, sortOrder: e.target.value })}
                >
                  <MenuItem value="asc">Ascending</MenuItem>
                  <MenuItem value="desc">Descending</MenuItem>
                </TextField>
              </Grid>
            </Grid>
            {data.items.length ? (
              <TableContainer sx={{ borderRadius: 4, border: "1px solid rgba(23, 73, 77, 0.10)" }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "rgba(23, 73, 77, 0.05)" }}>
                      <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Address</TableCell>
                      <TableCell />
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.items.map((user) => (
                      <TableRow key={user.id} hover>
                        <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell sx={{ minWidth: 240 }}>{user.address}</TableCell>
                        <TableCell align="right">
                          <Button component={Link} to={`/admin/users/${user.id}`}>
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <EmptyState title="No users found" />
            )}
            <Stack direction="row" spacing={2} sx={{ mt: 3, justifyContent: "flex-end", alignItems: "center", flexWrap: "wrap" }}>
              <Button disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>
                Previous
              </Button>
              <Typography sx={{ alignSelf: "center", fontWeight: 600 }}>
                Page {data.pagination.page || 1} of {data.pagination.totalPages || 1}
              </Typography>
              <Button
                disabled={(data.pagination.page || 1) >= (data.pagination.totalPages || 1)}
                onClick={() => setQuery({ ...query, page: query.page + 1 })}
              >
                Next
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </AppShell>
  );
};

export default AdminUsersPage;
