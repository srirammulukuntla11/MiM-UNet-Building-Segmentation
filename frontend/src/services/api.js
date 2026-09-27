import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
    timeout: 30000,
});

export const getAnalytics = async () => {
    const response = await api.get("/analytics");
    return response.data;
};

export default api;