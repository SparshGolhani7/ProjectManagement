import { axiosPublic, axiosPrivate } from "../api/axios";

const authService = {
    register: async (userData) => {
        const response = await axiosPublic.post("/auth/register", userData);
        return response.data;
    },
    login: async (credentials) => {
        const response = await axiosPublic.post("/auth/login", credentials);
        return response.data;
    },
    logout: async () => {
        const response = await axiosPrivate.post("/auth/logout");
        return response.data;
    },
    getCurrentUser: async () => {
        const response = await axiosPrivate.get("/auth/current-user");
        return response.data;
    },
    verifyEmail: async (token) => {
        const response = await axiosPublic.get(`/auth/verify-email/${token}`);
        return response.data;
    },
    resendEmailVerification: async () => {
        const response = await axiosPrivate.post("/auth/resend-email-verification");
        return response.data;
    },
    forgotPassword: async (email) => {
        const response = await axiosPublic.post("/auth/forgot-password", { email });
        return response.data;
    },
    resetPassword: async (token, newPassword) => {
        const response = await axiosPublic.post(`/auth/reset-password/${token}`, { newPassword });
        return response.data;
    },
    changePassword: async (passwords) => {
        const response = await axiosPrivate.post("/auth/change-password", passwords);
        return response.data;
    },
    refreshToken: async () => {
        const response = await axiosPublic.post("/auth/refresh-token");
        return response.data;
    }
};

export default authService;
