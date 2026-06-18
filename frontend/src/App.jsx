import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminUsersPage from "./pages/AdminUsersPage";
import AdminStoresPage from "./pages/AdminStoresPage";
import AdminAdminsPage from "./pages/AdminAdminsPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import StoreListingPage from "./pages/StoreListingPage";
import StoreOwnerDashboardPage from "./pages/StoreOwnerDashboardPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import UserDetailsPage from "./pages/UserDetailsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProtectedRoute from "./routes/ProtectedRoute";

const App = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    <Route element={<ProtectedRoute roles={["ADMIN"]} />}>
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      <Route path="/admin/users" element={<AdminUsersPage />} />
      <Route path="/admin/admins" element={<AdminAdminsPage />} />
      <Route path="/admin/users/:id" element={<UserDetailsPage />} />
      <Route path="/admin/stores" element={<AdminStoresPage />} />
    </Route>

    <Route element={<ProtectedRoute roles={["USER"]} />}>
      <Route path="/user/dashboard" element={<UserDashboardPage />} />
      <Route path="/stores" element={<StoreListingPage />} />
    </Route>

    <Route element={<ProtectedRoute roles={["STORE_OWNER"]} />}>
      <Route path="/store-owner/dashboard" element={<StoreOwnerDashboardPage />} />
    </Route>

    <Route element={<ProtectedRoute roles={["ADMIN", "USER", "STORE_OWNER"]} />}>
      <Route path="/change-password" element={<ChangePasswordPage />} />
    </Route>

    <Route path="/not-found" element={<NotFoundPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default App;
