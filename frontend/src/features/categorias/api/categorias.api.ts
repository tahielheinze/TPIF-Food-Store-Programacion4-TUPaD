import { axiosInstance } from "@/shared/api/axiosInstance";
import { Categoria, CategoriaInput } from "../types/categoria.types";

export const getCategoriasApi = async (): Promise<Categoria[]> => {
	const response = await axiosInstance.get<Categoria[]>("/categorias");
	return response.data;
};

export const crearCategoriaApi = async (
	data: CategoriaInput,
): Promise<Categoria> => {
	const response = await axiosInstance.post<Categoria>("/categorias", data);
	return response.data;
};

export const actualizarCategoriaApi = async (
	id: number,
	data: CategoriaInput,
): Promise<Categoria> => {
	const response = await axiosInstance.put<Categoria>(
		`/categorias/${id}`,
		data,
	);
	return response.data;
};

export const desactivarCategoriaApi = async (id: number): Promise<void> => {
	await axiosInstance.delete(`/categorias/${id}`);
};
