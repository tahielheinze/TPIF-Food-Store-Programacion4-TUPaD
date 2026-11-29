import axios from "axios";

export const axiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1",
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
	},
});

export const setupAxiosInterceptors = (onUnauthorized: () => void) => {
	axiosInstance.interceptors.response.use(
		(response) => response,
		(error) => {
			if (axios.isAxiosError(error) && error.response) {
				const status = error.response.status;
				const url = error.config?.url || "";

				if (
					status === 401 &&
					!url.includes("/auth/token") &&
					!url.includes("/auth/me")
				) {
					onUnauthorized();
				}
			}
			return Promise.reject(error);
		},
	);
};
