import React from "react";
import { usePedidos, useCambiarEstadoPedido } from "../hooks/usePedidos";
import { BadgeEstado } from "@/shared/ui/BadgeEstado";
import { Button } from "@/shared/ui/Button";

export const AdminPedidosPage: React.FC = () => {
	const { data, isLoading } = usePedidos(0, 100);
	const cambiarEstadoMutation = useCambiarEstadoPedido();

	const handleAvanzar = async (id: number, estadoActual: string) => {
		let siguienteEstado = "";
		if (estadoActual === "PENDIENTE") siguienteEstado = "EN_PREPARACION";
		else if (estadoActual === "EN_PREPARACION") siguienteEstado = "ENTREGADO";

		if (siguienteEstado) {
			await cambiarEstadoMutation.mutateAsync({ id, estado: siguienteEstado });
		}
	};

	const handleCancelarAdmin = async (id: number) => {
		if (
			window.confirm("Esta seguro de cancelar el pedido como Administrador?")
		) {
			await cambiarEstadoMutation.mutateAsync({ id, estado: "CANCELADO" });
		}
	};

	if (isLoading) return <p className="text-center py-8">Cargando pedidos...</p>;

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
				Gestion de Pedidos (Admin)
			</h2>

			<div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
				<table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
					<thead className="bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-200 text-xs uppercase font-bold border-b border-slate-200 dark:border-slate-700">
						<tr>
							<th className="px-6 py-4">ID</th>
							<th className="px-6 py-4">Usuario ID</th>
							<th className="px-6 py-4">Estado</th>
							<th className="px-6 py-4">Total</th>
							<th className="px-6 py-4 text-right">Acciones</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-200 dark:divide-slate-700">
						{data?.items.map((p) => (
							<tr
								key={p.id}
								className="hover:bg-slate-50 dark:hover:bg-slate-700/30"
							>
								<td className="px-6 py-4 font-mono text-xs">#{p.id}</td>
								<td className="px-6 py-4 font-mono text-xs">{p.usuario_id}</td>
								<td className="px-6 py-4">
									<BadgeEstado estado={p.estado} />
								</td>
								<td className="px-6 py-4 font-mono font-bold text-emerald-600">
									${p.total.toLocaleString()}
								</td>
								<td className="px-6 py-4 text-right space-x-2">
									{p.estado !== "ENTREGADO" && p.estado !== "CANCELADO" && (
										<>
											<Button
												variant="primary"
												size="sm"
												onClick={() => handleAvanzar(p.id, p.estado)}
											>
												Avanzar
											</Button>
											<Button
												variant="danger"
												size="sm"
												onClick={() => handleCancelarAdmin(p.id)}
											>
												Cancelar
											</Button>
										</>
									)}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};
