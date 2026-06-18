import client from "./client";

export const getStoresRequest = (params) => client.get("/stores", { params });
export const searchStoresRequest = (params) => client.get("/stores/search", { params });
export const submitRatingRequest = (payload) => client.post("/ratings", payload);
export const updateRatingRequest = (id, payload) => client.put(`/ratings/${id}`, payload);
