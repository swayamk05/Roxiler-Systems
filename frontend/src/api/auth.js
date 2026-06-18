import client from "./client";

export const registerRequest = (payload) => client.post("/auth/register", payload);
export const loginRequest = (payload) => client.post("/auth/login", payload);
export const logoutRequest = () => client.post("/auth/logout");
export const profileRequest = () => client.get("/auth/profile");
export const changePasswordRequest = (payload) => client.post("/auth/change-password", payload);
