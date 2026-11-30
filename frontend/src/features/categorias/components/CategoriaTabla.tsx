import React from "react";
import { Categoria } from "../types/categoria.types";
import { Button } from "@/shared/ui/Button";

export interface CategoriaTablaProps {
	categorias: Categoria[];
	onEditar: (categoria: Categoria) => void;
	onDesactivar: (id: number) => void;
}

export const CategoriaTabla: React.FC<CategoriaTablaProps> = ({
	categorias,
	onEditar,
	onDesactivar,
}) => {
	return (
		<div className="overflow-x-auto">
			<table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
				<thead className="bg-slate-100 dark:bg-slate-700/50 text-xs font-semibold uppercase">
					<tr>
						<th className="p-3">ID</th>
						<th className="p-3">Nombre</th>
						<th className="p-3">Descripcion</th>
						<th className="p-3 text-right">Acciones</th>
					</tr>
				</thead>
				<tbody className="divide-y divide-slate-200 dark:divide-slate-700">
					{categorias.length === 0 ? (
						<tr>
							<td colSpan={4} className="p-4 text-center text-slate-500">
								No hay categorias disponibles.
							</td>
						</tr>
					) : (
						categorias.map((c) => (
							<tr
								key={c.id}
								className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
							>
								<td className="p-3 font-mono">#{c.id}</td>
								<td className="p-3 font-medium text-slate-900 dark:text-slate-100">
									{c.nombre}
								</td>
								<td className="p-3 text-slate-500">{c.descripcion || "-"}</td>
								<td className="p-3 text-right space-x-2">
									<Button
										variant="outline"
										size="sm"
										onClick={() => onEditar(c)}
									>
										Editar
									</Button>
									<Button
										variant="danger"
										size="sm"
										onClick={() => onDesactivar(c.id)}
									>
										Desactivar
									</Button>
								</td>
							</tr>
						))
					)}
				</tbody>
			</table>
		</div>
	);
};
