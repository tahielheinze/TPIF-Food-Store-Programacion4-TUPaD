import { axiosInstance } from "@/shared/api/axiosInstance";
import { Usuario } from "../types/usuario.types";

export const getUsuariosApi = async (): Promise<Usuario[]> => {
	const response = await axiosInstance.get<Usuario[]>("/admin/usuarios");
	return response.data;
};

export const activarUsuarioApi = async (id: number): Promise<Usuario> => {
	const response = await axiosInstance.post<Usuario>(
		`/admin/usuarios/${id}/activar`,
	);
	return response.data;
};

export const desactivarUsuarioApi = async (id: number): Promise<Usuario> => {
	const response = await axiosInstance.post<Usuario>(
		`/admin/usuarios/${id}/desactivar`,
	);
	return response.data;
};
