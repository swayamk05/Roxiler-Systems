import { Box, CircularProgress } from "@mui/material";

const PageLoader = () => (
  <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
    <CircularProgress />
  </Box>
);

export default PageLoader;
