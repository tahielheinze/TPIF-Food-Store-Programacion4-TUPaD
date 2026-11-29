export interface Categoria {
	id: number;
	nombre: string;
	descripcion?: string | null;
	is_active: boolean;
}

export interface CategoriaInput {
	nombre: string;
	descripcion?: string;
}
