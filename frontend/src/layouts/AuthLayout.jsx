import { Box, Container, Paper, Typography } from "@mui/material";

const AuthLayout = ({ title, subtitle, children }) => (
  <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      background: "linear-gradient(135deg, #f4f1ea 0%, #d9e6d7 100%)"
    }}
  >
    <Container maxWidth="sm">
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {subtitle}
        </Typography>
        {children}
      </Paper>
    </Container>
  </Box>
);

export default AuthLayout;
