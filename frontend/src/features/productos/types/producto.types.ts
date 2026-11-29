import { Categoria } from "@/features/categorias/types/categoria.types";

export interface Producto {
	id: number;
	nombre: string;
	descripcion?: string | null;
	precio_base: number;
	stock: number;
	imagen_url?: string | null;
	disponible?: boolean;
	activo?: boolean;
	is_active?: boolean;
	categoria_id: number;
	categoria?: Categoria;
}

export interface ProductoInput {
	nombre: string;
	descripcion?: string;
	precio_base: number;
	stock: number;
	imagen_url?: string;
	categoria_id: number;
}

export interface ProductosPaginadosResponse {
	items: Producto[];
	total: number;
}

export type ProductosPaginados = ProductosPaginadosResponse;
