import React, { useState } from "react";
import { useProductos } from "../hooks/useProductos";
import { useCategorias } from "@/features/categorias/hooks/useCategorias";
import { ProductoCard } from "../components/ProductoCard";
import { Input } from "@/shared/ui/Input";

export const CatalogoPage: React.FC = () => {
	const [search, setSearch] = useState("");
	const [catFiltro, setCatFiltro] = useState<number | undefined>(undefined);

	const { data, isLoading } = useProductos({
		search: search || undefined,
		categoria_id: catFiltro,
		page: 1,
		limit: 50,
	});

	const { categorias } = useCategorias();

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
					Nuestros Productos
				</h1>
				<p className="text-sm text-slate-500 dark:text-slate-400">
					Selecciona tus platos favoritos y agregalos al carrito.
				</p>
			</div>

			<div className="flex flex-col sm:flex-row gap-4 items-center">
				<div className="w-full sm:w-72">
					<Input
						placeholder="Buscar productos..."
						value={search}
						onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
							setSearch(e.target.value)
						}
					/>
				</div>

				<div className="flex gap-2 overflow-x-auto w-full pb-1">
					<button
						onClick={() => setCatFiltro(undefined)}
						className={`px-3 py-1.5 text-xs rounded-full font-semibold transition-colors whitespace-nowrap ${
							catFiltro === undefined
								? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
								: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
						}`}
					>
						Todas
					</button>
					{categorias.map((c) => (
						<button
							key={c.id}
							onClick={() => setCatFiltro(c.id)}
							className={`px-3 py-1.5 text-xs rounded-full font-semibold transition-colors whitespace-nowrap ${
								catFiltro === c.id
									? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
									: "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
							}`}
						>
							{c.nombre}
						</button>
					))}
				</div>
			</div>

			{isLoading ? (
				<div className="p-8 text-center text-slate-500">
					Cargando catalogo...
				</div>
			) : (
				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
					{data?.items.map((prod) => (
						<ProductoCard key={prod.id} producto={prod} />
					))}
				</div>
			)}
		</div>
	);
};
