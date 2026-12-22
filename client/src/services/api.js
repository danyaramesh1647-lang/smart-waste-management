const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const apiRequest = async (endpoint, options = {}) => {
    const token = localStorage.getItem("token");

    const config = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
    };

    const response = await fetch(`${API_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
    }

    return data;
};

// AUTHENTICATION
export const registerUser = (userData) =>
    apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });

export const loginUser = (userData) =>
    apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(userData),
    });

// WASTE REPORTS
export const createReport = (reportData) =>
    apiRequest("/reports", {
        method: "POST",
        body: JSON.stringify(reportData),
    });

export const getReports = () => apiRequest("/reports");

export const updateReport = (id, reportData) =>
    apiRequest(`/reports/${id}`, {
        method: "PUT",
        body: JSON.stringify(reportData),
    });

export const updateReportStatus = (id, status) =>
    apiRequest(`/reports/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
    });

export const deleteReport = (id) =>
    apiRequest(`/reports/${id}`, {
        method: "DELETE",
    });