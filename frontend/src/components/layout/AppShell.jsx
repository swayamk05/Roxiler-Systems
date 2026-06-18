import {
  AppBar,
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from "@mui/material";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROLES } from "../../constants/roles";

const drawerWidth = 250;

const getLinks = (role) => {
  if (role === ROLES.ADMIN) {
    return [
      { label: "Dashboard", to: "/admin/dashboard" },
      { label: "Users", to: "/admin/users" },
      { label: "Stores", to: "/admin/stores" },
      { label: "Admins", to: "/admin/admins" },
      { label: "Change Password", to: "/change-password" }
    ];
  }

  if (role === ROLES.STORE_OWNER) {
    return [
      { label: "Dashboard", to: "/store-owner/dashboard" },
      { label: "Change Password", to: "/change-password" }
    ];
  }

  return [
    { label: "Dashboard", to: "/user/dashboard" },
    { label: "Change Password", to: "/change-password" }
  ];
};

const AppShell = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const links = getLinks(user?.role);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, rgba(209, 123, 15, 0.12), transparent 28%), linear-gradient(180deg, #f6f2e8 0%, #f2ede2 100%)"
      }}
    >
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: "rgba(23, 73, 77, 0.94)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)"
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Store Rating Platform
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.72, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Administration Workspace
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              component="span"
              sx={{
                px: 1.75,
                py: 0.75,
                borderRadius: 99,
                backgroundColor: "rgba(255,255,255,0.10)"
              }}
            >
              {user?.name}
            </Typography>
            <Button color="inherit" variant="outlined" onClick={handleLogout} sx={{ borderColor: "rgba(255,255,255,0.25)" }}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid rgba(23, 73, 77, 0.10)",
            background: "linear-gradient(180deg, #fffdf8 0%, #f8f3ea 100%)"
          }
        }}
      >
        <Toolbar />
        <List sx={{ p: 1.5 }}>
          {links.map((link) => (
            <ListItemButton
              key={link.to}
              component={Link}
              to={link.to}
              selected={location.pathname === link.to}
              sx={{
                mb: 0.75,
                borderRadius: 3,
                "&.Mui-selected": {
                  backgroundColor: "rgba(23, 73, 77, 0.10)",
                  color: "primary.main"
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "rgba(23, 73, 77, 0.14)"
                }
              }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{ fontWeight: location.pathname === link.to ? 700 : 500 }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, mt: 8 }}>
        {children}
      </Box>
    </Box>
  );
};

export default AppShell;
