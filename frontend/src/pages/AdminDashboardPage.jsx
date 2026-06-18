import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  TextField,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { createAdminUserRequest, getAdminDashboardRequest, getAdminUsersRequest } from "../api/admin";
import EmptyState from "../components/common/EmptyState";
import StatsCard from "../components/common/StatsCard";
import AppShell from "../components/layout/AppShell";
import PageLoader from "../components/common/PageLoader";
import { formatDate } from "../utils/format";
import { notify } from "../utils/toast";

const initialForm = {
  name: "",
  email: "",
  address: "",
  password: "",
  role: "ADMIN"
};

const roleOptions = [
  { label: "Admin", value: "ADMIN" },
  { label: "Normal User", value: "USER" },
  { label: "Store", value: "STORE_OWNER" }
];

const getRoleLabel = (role) => {
  if (role === "STORE_OWNER") {
    return "Store";
  }

  if (role === "ADMIN") {
    return "Admin";
  }

  return "User";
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

const AdminDashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);

  const loadDashboard = async () => {
    const response = await getAdminDashboardRequest();
    setDashboard(response.data.data);
  };

  const loadUsers = async () => {
    const response = await getAdminUsersRequest({
      page: 1,
      pageSize: 50,
      sortBy: "name",
      sortOrder: "asc"
    });
    setUsers(response.data.data.items);
  };

  useEffect(() => {
    Promise.all([loadDashboard(), loadUsers()]);
  }, []);

  const handleCreate = async () => {
    try {
      const errorMessage = validateUserForm(form);
      if (errorMessage) {
        notify(errorMessage);
        return;
      }

      await createAdminUserRequest(form);
      setForm(initialForm);
      await Promise.all([loadDashboard(), loadUsers()]);
      notify(`${getRoleLabel(form.role)} user created`);
    } catch (error) {
      notify(error.response?.data?.message || "Failed to create user");
    }
  };

  if (!dashboard) return <PageLoader />;

  return (
    <AppShell>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography color="text.secondary">
          Manage platform users from one place with clearer controls, cleaner data visibility, and a better admin workflow.
        </Typography>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatsCard label="Total Users" value={dashboard.totalUsers} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard label="Total Admins" value={dashboard.totalAdmins} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard label="Total Stores" value={dashboard.totalStores} />
        </Grid>
        <Grid item xs={12} md={3}>
          <StatsCard label="Total Ratings" value={dashboard.totalRatings} />
        </Grid>
      </Grid>
      <Grid container spacing={3} sx={{ mt: 1 }}>
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3.5, height: "100%", background: "linear-gradient(180deg, #fffdf8 0%, #f8f3ea 100%)" }}>
            <Chip label="User Creation" color="secondary" size="small" sx={{ mb: 2, fontWeight: 700 }} />
            <Typography variant="h6" gutterBottom>
              Add User
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Create admin, normal, or store users directly from the dashboard. Store users now get a linked store automatically.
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
              <TextField fullWidth select label="User Type" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                {roleOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
              <Button variant="contained" size="large" onClick={handleCreate}>
                Create User
              </Button>
            </Stack>
          </Paper>
        </Grid>
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3.5 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", sm: "center" }}
              spacing={2}
              sx={{ mb: 2 }}
            >
              <Box>
                <Chip label="Live Directory" size="small" sx={{ mb: 1, fontWeight: 700, bgcolor: "rgba(23, 73, 77, 0.10)", color: "primary.main" }} />
                <Typography variant="h6">All Users</Typography>
                <Typography variant="body2" color="text.secondary">
                  Showing up to 50 users sorted alphabetically.
                </Typography>
              </Box>
              <Button component={Link} to="/admin/users" variant="outlined">
                Open Full Users Page
              </Button>
            </Stack>
            {users.length ? (
              <TableContainer sx={{ borderRadius: 4, border: "1px solid rgba(23, 73, 77, 0.10)" }}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "rgba(23, 73, 77, 0.05)" }}>
                      <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Address</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Type</TableCell>
                      <TableCell sx={{ fontWeight: 700 }}>Joined</TableCell>
                      <TableCell />
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} hover>
                        <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell sx={{ minWidth: 220 }}>{user.address}</TableCell>
                        <TableCell>
                          <Chip label={getRoleLabel(user.role)} size="small" sx={{ fontWeight: 700 }} />
                        </TableCell>
                        <TableCell>{formatDate(user.createdAt)}</TableCell>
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
          </Paper>
        </Grid>
      </Grid>
    </AppShell>
  );
};

export default AdminDashboardPage;
