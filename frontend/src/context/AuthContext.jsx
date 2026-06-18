import { createContext, useEffect, useState } from "react";
import {
  changePasswordRequest,
  loginRequest,
  logoutRequest,
  profileRequest,
  registerRequest
} from "../api/auth";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    try {
      const response = await profileRequest();
      setUser(response.data.data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProfile();
  }, []);

  const login = async (payload) => {
    const response = await loginRequest(payload);
    setUser(response.data.data.user);
    return response;
  };

  const register = async (payload) => {
    const response = await registerRequest(payload);
    setUser(response.data.data.user);
    return response;
  };

  const logout = async () => {
    await logoutRequest();
    setUser(null);
  };

  const changePassword = (payload) => changePasswordRequest(payload);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        refreshProfile,
        login,
        register,
        logout,
        changePassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
