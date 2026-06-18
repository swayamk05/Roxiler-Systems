import { Paper, Typography } from "@mui/material";

const EmptyState = ({ title = "No data available" }) => (
  <Paper sx={{ p: 4, textAlign: "center" }}>
    <Typography variant="h6">{title}</Typography>
  </Paper>
);

export default EmptyState;
