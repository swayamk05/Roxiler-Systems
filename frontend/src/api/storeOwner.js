import client from "./client";

export const getStoreOwnerDashboardRequest = () => client.get("/store-owner/dashboard");
export const getStoreOwnerRatingsRequest = () => client.get("/store-owner/ratings");
