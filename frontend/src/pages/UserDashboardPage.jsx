import { Paper, Stack, Typography } from "@mui/material";
import AppShell from "../components/layout/AppShell";
import { useAuth } from "../hooks/useAuth";
import StoreListingSection from "../components/user/StoreListingSection";

const UserDashboardPage = () => {
  const { user } = useAuth();

  return (
    <AppShell>
      <Stack spacing={3}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            User Dashboard
          </Typography>
          <Typography>Welcome {user?.name}. Use the store listing below to submit and update your ratings.</Typography>
        </Paper>
        <StoreListingSection />
      </Stack>
    </AppShell>
  );
};

export default UserDashboardPage;
