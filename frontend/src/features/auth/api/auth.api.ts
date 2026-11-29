import { axiosInstance } from "@/shared/api/axiosInstance";
import { LoginInput, UserCreateInput, UserPublic } from "../types/auth.types";

export const getMeApi = async (): Promise<UserPublic> => {
	const response = await axiosInstance.get<UserPublic>("/auth/me");
	return response.data;
};

export const loginApi = async (data: LoginInput): Promise<UserPublic> => {
	const formData = new URLSearchParams();
	formData.append("username", data.username);
	formData.append("password", data.password);

	// 1. Inicia sesion y establece la cookie HttpOnly
	await axiosInstance.post("/auth/token", formData, {
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
	});

	// 2. Obtiene inmediatamente los datos completos del usuario (id, role, full_name, etc.)
	return await getMeApi();
};

export const registerApi = async (
	data: UserCreateInput,
): Promise<UserPublic> => {
	const response = await axiosInstance.post<UserPublic>("/auth/register", data);
	return response.data;
};

export const logoutApi = async (): Promise<void> => {
	await axiosInstance.post("/auth/logout");
};
