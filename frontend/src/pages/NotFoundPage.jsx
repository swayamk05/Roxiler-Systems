import { Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <Container sx={{ py: 10, textAlign: "center" }}>
    <Typography variant="h3" gutterBottom>
      404
    </Typography>
    <Typography sx={{ mb: 2 }}>The page you requested was not found.</Typography>
    <Button component={Link} to="/login" variant="contained">
      Return to Login
    </Button>
  </Container>
);

export default NotFoundPage;
