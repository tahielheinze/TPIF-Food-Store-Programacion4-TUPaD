import React, { useState } from "react";
import { useCategorias } from "../hooks/useCategorias";
import { CategoriaTabla } from "../components/CategoriaTabla";
import { CategoriaModal } from "../components/CategoriaModal";
import { Categoria, CategoriaInput } from "../types/categoria.types";
import { Button } from "@/shared/ui/Button";

export const AdminCategoriasPage: React.FC = () => {
	const {
		categorias,
		isLoading,
		isError,
		crearCategoria,
		actualizarCategoria,
		desactivarCategoria,
	} = useCategorias();

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [categoriaAEditar, setCategoriaAEditar] = useState<Categoria | null>(
		null,
	);

	const handleNuevaCategoria = () => {
		setCategoriaAEditar(null);
		setIsModalOpen(true);
	};

	const handleEditar = (categoria: Categoria) => {
		setCategoriaAEditar(categoria);
		setIsModalOpen(true);
	};

	const handleSubmit = async (data: CategoriaInput) => {
		if (categoriaAEditar) {
			await actualizarCategoria({ id: categoriaAEditar.id, data });
		} else {
			await crearCategoria(data);
		}
		setIsModalOpen(false);
	};

	const handleDesactivar = async (id: number) => {
		if (window.confirm("¿Esta seguro de anular esta categoria?")) {
			await desactivarCategoria(id);
		}
	};

	if (isLoading)
		return <div className="p-6 text-center">Cargando categorias...</div>;
	if (isError)
		return (
			<div className="p-6 text-center text-rose-500">
				Error al cargar categorias.
			</div>
		);

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
					Gestion de Categorias
				</h1>
				<Button onClick={handleNuevaCategoria}>Nueva Categoria</Button>
			</div>

			<CategoriaTabla
				categorias={categorias}
				onEditar={handleEditar}
				onDesactivar={handleDesactivar}
			/>

			<CategoriaModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleSubmit}
				categoria={categoriaAEditar}
			/>
		</div>
	);
};
