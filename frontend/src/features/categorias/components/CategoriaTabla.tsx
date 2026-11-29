import React from "react";
import { Categoria } from "../types/categoria.types";
import { Button } from "@/shared/ui/Button";

interface CategoriaTablaProps {
	categorias: Categoria[];
	onEditar: (cat: Categoria) => void;
	onEliminar: (id: number) => void;
}

export const CategoriaTabla: React.FC<CategoriaTablaProps> = ({
	categorias,
	onEditar,
	onEliminar,
}) => {
	return (
		<div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
			<table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
				<thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 text-xs uppercase font-bold border-b border-slate-200 dark:border-slate-700">
					<tr>
						<th className="px-6 py-4">ID</th>
						<th className="px-6 py-4">Nombre</th>
						<th className="px-6 py-4">Descripcion</th>
						<th className="px-6 py-4 text-right">Acciones</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-slate-200 dark:divide-slate-700">
					{categorias.map((cat) => (
						<tr
							key={cat.id}
							className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
						>
							<td className="px-6 py-4 font-mono text-xs">{cat.id}</td>
							<td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-100">
								{cat.nombre}
							</td>
							<td className="px-6 py-4">{cat.descripcion || "-"}</td>
							<td className="px-6 py-4 text-right space-x-2">
								<Button
									variant="secondary"
									size="sm"
									onClick={() => onEditar(cat)}
								>
									Editar
								</Button>
								<Button
									variant="danger"
									size="sm"
									onClick={() => onEliminar(cat.id)}
								>
									Anular
								</Button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
