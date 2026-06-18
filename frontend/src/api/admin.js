import client from "./client";

const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== null && value !== undefined)
  );

export const getAdminDashboardRequest = () => client.get("/admin/dashboard");
export const getAdminUsersRequest = (params) => client.get("/admin/users", { params: cleanParams(params) });
export const getAdminUserDetailsRequest = (id) => client.get(`/admin/users/${id}`);
export const createAdminUserRequest = (payload) => client.post("/admin/users", payload);
export const getAdminStoresRequest = (params) => client.get("/admin/stores", { params: cleanParams(params) });
export const createAdminStoreRequest = (payload) => client.post("/admin/stores", payload);
