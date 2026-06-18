import { Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAdminUserDetailsRequest } from "../api/admin";
import AppShell from "../components/layout/AppShell";
import PageLoader from "../components/common/PageLoader";

const UserDetailsPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getAdminUserDetailsRequest(id).then((response) => setUser(response.data.data.user));
  }, [id]);

  if (!user) return <PageLoader />;

  return (
    <AppShell>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          User Details
        </Typography>
        <Typography>Name: {user.name}</Typography>
        <Typography>Email: {user.email}</Typography>
        <Typography>Address: {user.address}</Typography>
        <Typography>Role: {user.role}</Typography>
        {user.role === "STORE_OWNER" && (
          <Typography>Average Store Rating: {user.averageStoreRating ?? "N/A"}</Typography>
        )}
      </Paper>
    </AppShell>
  );
};

export default UserDetailsPage;
