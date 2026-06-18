import { Card, CardContent, Typography } from "@mui/material";

const StatsCard = ({ label, value }) => (
  <Card
    sx={{
      minWidth: 220,
      height: "100%",
      background: "linear-gradient(180deg, rgba(255,253,248,0.98) 0%, rgba(250,246,238,0.98) 100%)"
    }}
  >
    <CardContent>
      <Typography color="text.secondary" gutterBottom sx={{ fontSize: 15, fontWeight: 600 }}>
        {label}
      </Typography>
      <Typography variant="h4" sx={{ color: "primary.main" }}>
        {value}
      </Typography>
    </CardContent>
  </Card>
);

export default StatsCard;
