import {
  Button,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { createAdminStoreRequest, getAdminStoresRequest, getAdminUsersRequest } from "../api/admin";
import AppShell from "../components/layout/AppShell";
import EmptyState from "../components/common/EmptyState";
import { notify } from "../utils/toast";

const validateStoreForm = (form) => {
  if (form.name.trim().length < 20 || form.name.trim().length > 60) {
    return "Store name must be between 20 and 60 characters";
  }
  if (!/\S+@\S+\.\S+/.test(form.email)) {
    return "Store email must be valid";
  }
  if (!form.address.trim() || form.address.trim().length > 400) {
    return "Store address must be between 1 and 400 characters";
  }
  if (form.password && !/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(form.password)) {
    return "Password must be 8-16 chars with one uppercase and one special character";
  }
  return null;
};

const AdminStoresPage = () => {
  const [query, setQuery] = useState({ page: 1, pageSize: 10, sortBy: "name", sortOrder: "asc", search: "" });
  const [data, setData] = useState({ items: [] });
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", address: "", ownerId: "", password: "" });

  const loadStores = async () => {
    const response = await getAdminStoresRequest(query);
    setData(response.data.data);
  };

  useEffect(() => {
    loadStores();
    getAdminUsersRequest({ role: "STORE_OWNER", pageSize: 50, sortBy: "name", sortOrder: "asc" }).then((response) =>
      setOwners(response.data.data.items)
    );
  }, [query]);

  const handleCreate = async () => {
    try {
      const errorMessage = validateStoreForm(form);
      if (errorMessage) {
        notify(errorMessage);
        return;
      }

      await createAdminStoreRequest({
        name: form.name,
        email: form.email,
        address: form.address,
        ownerId: form.ownerId || null,
        password: form.password || null
      });

      setForm({ name: "", email: "", address: "", ownerId: "", password: "" });
      loadStores();
      notify("Store created");
    } catch (error) {
      notify(error.response?.data?.message || "Failed to create store");
    }
  };

  return (
    <AppShell>
      <Typography variant="h4" gutterBottom>
        Manage Stores
      </Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Create Store
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Leave password blank to assign an existing store owner. Fill it to create a new store owner login for this store.
        </Typography>
        <Stack spacing={2}>
          <TextField label="Store Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <TextField label="Store Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <TextField label="Store Address" multiline rows={3} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <TextField
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            helperText="Optional. Required only when creating a new store owner account."
          />
          <TextField select label="Store Owner" value={form.ownerId} onChange={(e) => setForm({ ...form, ownerId: e.target.value })}>
            <MenuItem value="">Unassigned</MenuItem>
            {owners.map((owner) => (
              <MenuItem key={owner.id} value={owner.id}>
                {owner.name}
              </MenuItem>
            ))}
          </TextField>
          <Button variant="contained" onClick={handleCreate}>
            Create Store
          </Button>
        </Stack>
      </Paper>
      <Paper sx={{ p: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
          <TextField label="Search" value={query.search} onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })} />
          <TextField select label="Sort By" value={query.sortBy} onChange={(e) => setQuery({ ...query, sortBy: e.target.value })}>
            <MenuItem value="name">Name</MenuItem>
            <MenuItem value="email">Email</MenuItem>
          </TextField>
          <TextField select label="Order" value={query.sortOrder} onChange={(e) => setQuery({ ...query, sortOrder: e.target.value })}>
            <MenuItem value="asc">Ascending</MenuItem>
            <MenuItem value="desc">Descending</MenuItem>
          </TextField>
        </Stack>
        {data.items.length ? (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Average Rating</TableCell>
                <TableCell>Owner</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.items.map((store) => (
                <TableRow key={store.id}>
                  <TableCell>{store.name}</TableCell>
                  <TableCell>{store.email}</TableCell>
                  <TableCell>{store.address}</TableCell>
                  <TableCell>{store.averageRating ?? "N/A"}</TableCell>
                  <TableCell>{store.owner?.name || "Unassigned"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <EmptyState title="No stores found" />
        )}
        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
          <Button disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>
            Previous
          </Button>
          <Typography sx={{ alignSelf: "center" }}>
            Page {data.pagination?.page || 1} of {data.pagination?.totalPages || 1}
          </Typography>
          <Button
            disabled={(data.pagination?.page || 1) >= (data.pagination?.totalPages || 1)}
            onClick={() => setQuery({ ...query, page: query.page + 1 })}
          >
            Next
          </Button>
        </Stack>
      </Paper>
    </AppShell>
  );
};

export default AdminStoresPage;
