import {
  Box,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import AppShell from "../components/layout/AppShell";
import EmptyState from "../components/common/EmptyState";
import PageLoader from "../components/common/PageLoader";
import { getStoreOwnerDashboardRequest, getStoreOwnerRatingsRequest } from "../api/storeOwner";
import { formatDate } from "../utils/format";
import { notify } from "../utils/toast";

const StoreOwnerDashboardPage = () => {
  const [dashboard, setDashboard] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [dashboardRes, ratingsRes] = await Promise.all([
          getStoreOwnerDashboardRequest(),
          getStoreOwnerRatingsRequest()
        ]);
        setDashboard(dashboardRes.data.data);
        setRatings(ratingsRes.data.data.items);
        setErrorMessage("");
      } catch (error) {
        const message = error.response?.data?.message || "Unable to load store owner dashboard";
        setDashboard(null);
        setRatings([]);
        setErrorMessage(message);

        if (error.response?.status !== 404) {
          notify(message);
        }
      }
    };

    loadDashboard();
  }, []);

  if (!dashboard && !errorMessage) return <PageLoader />;

  return (
    <AppShell>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" gutterBottom>
          Store Owner Dashboard
        </Typography>
        <Typography color="text.secondary">
          Review your assigned store performance and track incoming customer ratings.
        </Typography>
      </Box>
      {errorMessage ? (
        <EmptyState title="No store assigned to this store owner yet" />
      ) : (
        <Stack spacing={3}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">{dashboard.store.name}</Typography>
            <Typography>Average Rating: {dashboard.averageRating ?? "N/A"}</Typography>
            <Typography>Total Ratings: {dashboard.totalRatings}</Typography>
          </Paper>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Submitted Ratings
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>User Name</TableCell>
                  <TableCell>User Email</TableCell>
                  <TableCell>Rating</TableCell>
                  <TableCell>Date Submitted</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ratings.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.userName}</TableCell>
                    <TableCell>{item.userEmail}</TableCell>
                    <TableCell>{item.rating}</TableCell>
                    <TableCell>{formatDate(item.createdAt)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Stack>
      )}
    </AppShell>
  );
};

export default StoreOwnerDashboardPage;
